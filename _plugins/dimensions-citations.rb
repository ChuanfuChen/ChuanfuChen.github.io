require "json"
require "open-uri"
require "uri"

module Jekyll
  # Resolves the Dimensions "Citations" count for a DOI at build time so the
  # publication template can omit the badge entirely when it is zero. The
  # keyless Metrics API (https://metrics-api.dimensions.ai) returns
  # {"times_cited": N, ...} for every indexed DOI, including zeros.
  #
  # Counts are cached in _data/dimensions_citations.json. When the API is
  # unreachable (e.g. a CI runner with restricted network) the last cached
  # value is reused; with no cache at all the tag returns an empty string and
  # the template fails open (renders the live badge, whose own
  # data-hide-zero-citations option still hides a live zero in the browser).
  class DimensionsCitationsTag < Liquid::Tag
    Counts = {}

    CACHE_FILE = File.join("_data", "dimensions_citations.json")
    METRICS_URL = "https://metrics-api.dimensions.ai/doi/%s".freeze
    USER_AGENT =
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 " \
      "(KHTML, like Gecko) Chrome/120.0 Safari/537.36".freeze

    def self.cache_path(site)
      return nil unless site
      File.join(site.source, CACHE_FILE)
    end

    def self.read_cache(site)
      path = cache_path(site)
      return {} unless path && File.file?(path)
      JSON.parse(File.read(path))
    rescue StandardError
      {}
    end

    def self.write_cache(site, doi, value)
      path = cache_path(site)
      return unless path
      cache = read_cache(site)
      return if cache[doi].to_s == value.to_s
      cache[doi] = value
      File.write(path, JSON.pretty_generate(cache) + "\n")
    rescue StandardError
      # A read-only build directory must never break the site build.
    end

    def initialize(tag_name, params, tokens)
      super
      splitted = params.split(" ").map(&:strip)
      @doi = splitted[0]
    end

    def render(context)
      doi = context[@doi.strip].to_s.strip
      return "" if doi.empty?
      return Counts[doi] if Counts.key?(doi)

      site = context.registers[:site]
      count = nil

      begin
        url = format(METRICS_URL, URI.encode_www_form_component(doi))
        raw = URI.open(
          url,
          "User-Agent" => USER_AGENT,
          open_timeout: 10,
          read_timeout: 15
        ).read
        data = JSON.parse(raw)
        unless data["times_cited"].nil?
          count = data["times_cited"].to_i.to_s
          self.class.write_cache(site, doi, count)
        end
      rescue StandardError => e
        puts "Error fetching Dimensions citations for #{doi}: #{e.class} - #{e.message}"
      end

      if count.nil?
        cached = self.class.read_cache(site)[doi]
        count = cached.nil? || cached.to_s.empty? ? "" : cached.to_s
      end

      Counts[doi] = count
      count
    end
  end
end

Liquid::Template.register_tag("dimensions_citations", Jekyll::DimensionsCitationsTag)
