# frozen_string_literal: true

require "jekyll-archives-v2"

# The site publishes the same blog series in English, Chinese and Russian.
# jekyll-archives-v2 has no locale filter, so keep the generated /blog/year,
# /blog/tag and /blog/category archives English-only. Localized blog indexes
# use pagination instead of localized archive pages. Other collections such
# as books keep their original archive behavior.

module Jekyll
  module ArchivesV2
    class Archives
      def years(collection)
        collection = @site.collections[collection] if collection.is_a?(String)
        documents = collection.docs
        if collection_label(collection) == "posts"
          documents = documents.select { |document| document.data["locale"].to_s == "en" }
        end
        date_attr_hash(documents, "%Y")
      end

      def doc_attr_hash(collection, doc_attr)
        hash = Hash.new { |hsh, key| hsh[key] = [] }
        documents = collection.docs
        if collection_label(collection) == "posts"
          documents = documents.select { |document| document.data["locale"].to_s == "en" }
        end

        documents.each do |document|
          document.data[doc_attr]&.each do |value|
            hash[value] << document
          end
        end
        hash.each_value { |documents| documents.sort!.reverse! }
        hash
      end

      private

      def collection_label(collection)
        collection.respond_to?(:label) ? collection.label.to_s : collection.name.to_s
      end
    end
  end
end
