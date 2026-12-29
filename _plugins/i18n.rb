# frozen_string_literal: true

# -----------------------------------------------------------------------------
# Minimal i18n layer — no external gems, works with `bundle exec jekyll build`.
#
# What it gives the templates:
#
#   1. {{ 'ui.search' | t }}            UI string for the current page language,
#                                       falling back to the English string, then
#                                       to the key itself.
#   2. {{ 'meta.language' | t: 'ru' }}  same, forced to a given language.
#   3. {{ '/publications/' | lang_url }} "/ru/publications/" on a Russian page.
#   4. page.lang                        every page/post gets the site default
#                                       language unless its front matter says
#                                       otherwise (see `defaults` in _config.yml).
#
# And at build time:
#
#   5. For every English page that declares `lang_ref: <key>`, generate an
#      English-content copy at /<lang>/<permalink>/ for every language that has
#      no hand-written translation yet, flagged with `fallback_from`.
#      Add `i18n_skip: true` to opt a page out.
#
# The switcher, the hreflang tags and the nav all key off `lang_ref`, so a page
# is "the same page" in every language without any per-page link bookkeeping.
# -----------------------------------------------------------------------------

module Jekyll
  module SiteI18n
    module_function

    def default_lang(site)
      (site.config["lang"] || "en").to_s
    end

    def languages(site)
      Array(site.data["i18n_languages"]).map { |entry| entry["code"] }.compact
    end

    def strings(site, lang)
      site.data.dig("i18n", lang.to_s) || {}
    end

    # "ui.search" -> data["ui"]["search"], nil when any segment is missing.
    def dig_string(hash, dotted)
      dotted.to_s.split(".").reduce(hash) do |node, key|
        node.is_a?(Hash) ? node[key] : nil
      end
    end

    def lookup(site, lang, key)
      value = dig_string(strings(site, lang), key)
      return value unless value.nil?

      fallback = default_lang(site)
      return value if lang.to_s == fallback

      dig_string(strings(site, fallback), key)
    end
  end

  module I18nFilters
    def t(key, lang = nil)
      site = @context.registers[:site]
      lang ||= current_i18n_lang
      value = Jekyll::SiteI18n.lookup(site, lang, key)
      value.nil? ? key.to_s : value
    end

    # Prefix an internal path with the current language, e.g. /zh/news/.
    # Absolute URLs, anchors and mail links are returned untouched.
    def lang_url(path)
      site = @context.registers[:site]
      lang = current_i18n_lang
      default = Jekyll::SiteI18n.default_lang(site)
      return path if lang == default
      return path if path.nil? || path.to_s.match?(%r{\A(?:[a-z]+:|//|#)})

      path = path.to_s
      return "/#{lang}/" if path == "/" || path.empty?

      "/#{lang}#{path.start_with?('/') ? '' : '/'}#{path}"
    end

    private

    def current_i18n_lang
      site = @context.registers[:site]
      page = @context.registers[:page]
      lang = page["lang"] if page.respond_to?(:[])
      (lang || Jekyll::SiteI18n.default_lang(site)).to_s
    end
  end

  # Creates /zh/… and /ru/… copies of pages that only exist in English, so the
  # language switcher never dead-ends. Hand-written translations always win.
  module BlogCategoryFilters
    # Jekyll treats every directory below _posts as a category. Translated
    # posts live in _posts/zh and _posts/ru, so remove those path-derived
    # language categories before rendering blog metadata.
    def clean_blog_categories(categories, lang)
      language_codes = %w[en zh ru]
      Array(categories).map(&:to_s).reject do |category|
        category == lang.to_s || language_codes.include?(category)
      end
    end
  end

  class I18nFallbackGenerator < Jekyll::Generator
    safe true
    priority :low

    def generate(site)
      default = Jekyll::SiteI18n.default_lang(site)
      others = Jekyll::SiteI18n.languages(site) - [default]
      return if others.empty?

      originals = site.pages.select { |page| translatable?(page, default) }

      originals.each do |original|
        others.each do |lang|
          next if translated?(site, lang, original.data["lang_ref"], default)

          site.pages << build_fallback(site, original, lang, default)
        end
      end
    end

    private

    def translatable?(page, default)
      permalink = page.data["permalink"]
      return false unless permalink.is_a?(String) && !permalink.empty?
      return false unless (page.data["lang"] || default).to_s == default
      return false if page.data["lang_ref"].to_s.empty?
      return false if page.data["i18n_skip"]
      return false if page.data["pagination"] # paginated pages are language-specific
      return false if permalink.match?(/\.(html|xml|txt|json|css|js)\z/)

      true
    end

    def translated?(site, lang, lang_ref, default)
      site.pages.any? do |page|
        (page.data["lang"] || default).to_s == lang && page.data["lang_ref"] == lang_ref
      end
    end

    def build_fallback(site, original, lang, default)
      permalink = original.data["permalink"]
      target = permalink == "/" ? "/#{lang}/" : "/#{lang}#{permalink}"

      # Keep the original source directory so `{% include_relative %}` layouts
      # (e.g. _layouts/profiles.liquid) still resolve their fragments; the
      # public URL comes from `permalink`, not from this path.
      source_dir = File.dirname(original.path.to_s)
      source_dir = source_dir == "." ? "/" : "/#{source_dir.delete_prefix("/")}"

      # The virtual file name MUST be unique per (language, page). Jekyll caches
      # parsed Liquid templates by `document.path` (see LiquidRenderer::File#parse),
      # and `Page#path` falls back to `relative_path`. Reusing one generic name
      # like `index-<lang>.html` for every fallback page made all of them share a
      # cache key: the first fallback that contained Liquid leaked its template
      # into every later one (e.g. /ru/repositories/ rendered the projects grid).
      page_name = "index-#{lang}-#{original.data["lang_ref"]}.html"
      page = Jekyll::PageWithoutAFile.new(site, site.source, source_dir, page_name)
      page.data = original.data.dup
      page.data["lang"] = lang
      page.data["permalink"] = target
      page.data["fallback_from"] = default
      page.content = original.content
      page
    end
  end
end

Liquid::Template.register_filter(Jekyll::I18nFilters)
Liquid::Template.register_filter(Jekyll::BlogCategoryFilters)
