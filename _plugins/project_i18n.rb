# frozen_string_literal: true

# -----------------------------------------------------------------------------
# Trilingual project detail pages.
#
# Every _projects/<slug>.md is authored as ONE source document holding three
# language blocks separated by the headings:
#
#   <English body>
#   ## 中文 {#chinese}
#   <Chinese body>
#   ## Русский {#russian}
#   <Russian body>
#
# The site i18n model uses real per-language URLs (see _plugins/i18n.rb and the
# top-right switcher), so a project detail page must render ONE language per URL:
#
#   /projects/<slug>/      English (the original collection document, rewritten)
#   /zh/projects/<slug>/    Chinese (virtual PageWithoutAFile)
#   /ru/projects/<slug>/    Russian (virtual PageWithoutAFile)
#
# All three share `lang_ref: project-<slug>`, so the switcher
# (_includes/i18n/switcher.liquid) and the hreflang cluster
# (_includes/i18n/alternates.liquid) treat them as the same page in three
# languages. The source markdown stays a single three-section file for easy
# editing in Obsidian; splitting happens at build time.
#
# The in-page English · 中文 · Русский navigation paragraphs
# (class="proj-lang-nav") and the language-label headings are dropped from the
# rendered blocks: the global navbar switcher replaces them.
# -----------------------------------------------------------------------------

module Jekyll
  class ProjectI18nGenerator < Generator
    safe true
    priority :low

    # Delimiter headings. The {#chinese} / {#russian} attribute is the canonical
    # marker; the attribute is made optional so a hand-edited heading still works.
    MARKER_ZH = %r{^[ \t]*##[ \t]+中文(?:[ \t]+\{#chinese\})?[ \t]*\r?\n}
    MARKER_RU = %r{^[ \t]*##[ \t]+Русский(?:[ \t]+\{#russian\})?[ \t]*\r?\n}

    # Obsolete in-page language switcher paragraphs.
    NAV_RE = %r{<p[^>]*class="[^"]*proj-lang-nav[^"]*"[^>]*>.*?</p>\s*}m

    def generate(site)
      collection = site.collections["projects"]
      return unless collection

      collection.docs.each do |doc|
        parts = split_content(doc.content.to_s)
        next unless parts

        slug = slug_for(doc)
        ref = "project-#{slug}"

        # The collection document itself is rendered at the English URL and now
        # carries only the English block.
        doc.content = clean_block(parts[:en])
        doc.data["lang"] = "en"
        doc.data["lang_ref"] = ref
        doc.data["project_detail"] = true

        %w[zh ru].each do |lang|
          page = PageWithoutAFile.new(site, site.source, "_projects", "project-#{lang}-#{slug}.md")
          page.data = doc.data.dup
          page.data["lang"] = lang
          page.data["lang_ref"] = ref
          page.data["project_detail"] = true
          page.data["permalink"] = "/#{lang}/projects/#{slug}/"
          localize_meta(page, site, slug, lang)
          page.content = clean_block(parts[lang.to_sym])
          site.pages << page
        end
      end
    end

    private

    def slug_for(doc)
      return doc.data["slug"].to_s if doc.data["slug"] && !doc.data["slug"].to_s.empty?

      File.basename(doc.path.to_s, File.extname(doc.path.to_s))
    end

    # Returns { en:, zh:, ru: } raw blocks, or nil when the document does not
    # follow the three-section convention.
    def split_content(raw)
      text = raw.gsub("\r\n", "\n")
      m_zh = MARKER_ZH.match(text)
      m_ru = MARKER_RU.match(text)
      return nil unless m_zh && m_ru
      return nil unless m_zh.begin(0) < m_ru.begin(0)

      {
        en: text[0...m_zh.begin(0)],
        zh: text[m_zh.end(0)...m_ru.begin(0)],
        ru: text[m_ru.end(0)..]
      }
    end

    # Remove the obsolete in-page switcher and the horizontal rules that only
    # separated the language blocks, then normalise surrounding blank lines.
    def clean_block(block)
      cleaned = block.to_s.gsub(NAV_RE, "")
      cleaned = cleaned.strip
      cleaned = cleaned.sub(/\A---[ \t]*\n?/, "")
      cleaned = cleaned.sub(/\n?---[ \t]*\z/, "")
      cleaned.strip + "\n"
    end

    # The card translations already carry localized titles/descriptions; reuse
    # them for the virtual pages' <h1>, <title> and meta description.
    def localize_meta(page, site, slug, lang)
      tr = site.data.dig("translations", "projects", slug, lang)
      return unless tr.is_a?(Hash)

      page.data["title"] = tr["title"] if tr["title"]
      page.data["description"] = tr["description"] if tr["description"]
    end
  end
end
