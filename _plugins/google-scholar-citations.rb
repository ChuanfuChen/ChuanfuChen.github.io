require "active_support/all"
require 'nokogiri'
require 'open-uri'
require 'json'

module Helpers
  extend ActiveSupport::NumberHelper
end

module Jekyll
  class GoogleScholarCitationsTag < Liquid::Tag
    Citations = { }
    ProfileCounts = { }

    # Counts scraped from Google Scholar are cached in this data file so that a
    # build on a machine Google blocks (e.g. GitHub Actions runners, which get a
    # captcha / redirect instead of the page) can still print the last known
    # number instead of "N/A".
    CACHE_FILE = File.join("_data", "scholar_citations.json")

    PROFILE_URL = "https://scholar.google.com/citations?hl=en&user=%s&pagesize=100&cstart=%d".freeze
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

    def self.write_cache(site, article_id, value)
      path = cache_path(site)
      return unless path
      cache = read_cache(site)
      return if cache[article_id].to_s == value.to_s
      cache[article_id] = value
      File.write(path, JSON.pretty_generate(cache) + "\n")
    rescue StandardError
      # A read-only build directory must never break the site build.
    end

    # Citation counters live on the author's profile page, one number per listed
    # paper. The per-paper "view_citation" page is not usable: Google answers it
    # with a redirect to an anti-bot interstitial, which carries no "Cited by n"
    # text at all (that used to be reported as "0 citations").
    def self.profile_counts(scholar_id)
      return ProfileCounts[scholar_id] if ProfileCounts.key?(scholar_id)

      counts = {}
      cstart = 0
      loop do
        doc = Nokogiri::HTML(URI.open(format(PROFILE_URL, scholar_id, cstart), "User-Agent" => USER_AGENT))
        rows = doc.css("tr.gsc_a_tr")
        break if rows.empty?

        rows.each do |row|
          link = row.at_css("a.gsc_a_at")
          next unless link
          match = link["href"].to_s.match(/citation_for_view=[^:]+:([A-Za-z0-9_-]+)/)
          next unless match
          counter = row.at_css("td.gsc_a_c a")
          value = counter ? counter.text.strip : ""
          counts[match[1]] = value.empty? ? "0" : value
        end

        break if rows.size < 100
        cstart += 100
        break if cstart > 900
      end

      ProfileCounts[scholar_id] = counts
      counts
    end

    def initialize(tag_name, params, tokens)
      super
      splitted = params.split(" ").map(&:strip)
      @scholar_id = splitted[0]
      @article_id = splitted[1]

      if @scholar_id.nil? || @scholar_id.empty?
        puts "Invalid scholar_id provided"
      end

      if @article_id.nil? || @article_id.empty?
        puts "Invalid article_id provided"
      end
    end

    def render(context)
      article_id = context[@article_id.strip]
      scholar_id = context[@scholar_id.strip]
      site = context.registers[:site]

      # If the citation count has already been fetched, return it
      return "#{GoogleScholarCitationsTag::Citations[article_id]}" if GoogleScholarCitationsTag::Citations[article_id]

      begin
        # Sleep for a random amount of time to avoid being blocked
        sleep(rand(1.5..3.5))

        counts = GoogleScholarCitationsTag.profile_counts(scholar_id)
        raise "article #{article_id} not found on the profile page" unless counts.key?(article_id)

        citation_count = Helpers.number_to_human(
          counts[article_id].delete(",").to_i,
          :format => '%n%u',
          :precision => 2,
          :units => { :thousand => 'K', :million => 'M', :billion => 'B' }
        )

        # Remember the value so a later build that Google blocks can reuse it.
        GoogleScholarCitationsTag.write_cache(site, article_id, citation_count)
      rescue Exception => e
        cached = GoogleScholarCitationsTag.read_cache(site)[article_id]
        citation_count = cached.nil? || cached.to_s.empty? ? "N/A" : cached

        # Print the error message including the exception class and message
        puts "Error fetching citation count for #{article_id} (scholar #{scholar_id}): #{e.class} - #{e.message}"
      end

      GoogleScholarCitationsTag::Citations[article_id] = citation_count
      return "#{citation_count}"
    end
  end
end

Liquid::Template.register_tag('google_scholar_citations', Jekyll::GoogleScholarCitationsTag)
