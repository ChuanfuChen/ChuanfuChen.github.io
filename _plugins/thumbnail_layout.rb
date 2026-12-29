# frozen_string_literal: true

# Classify blog thumbnails from their intrinsic dimensions so the post layout
# can use a compact banner for figures and a right-hand treatment for square
# portraits/photos. Posts may override the result with `thumbnail_layout`.
module ThumbnailLayout
  module ImageDimensions
    @cache = {}

    module_function

    def for_path(path)
      return @cache[path] if @cache.key?(path)

      @cache[path] = read(path)
    end

    def read(path)
      return nil unless File.file?(path)

      data = File.binread(path)
      return nil if data.bytesize < 24

      if data.start_with?("\x89PNG\r\n\x1a\n".b)
        width, height = data[16, 8].unpack("NN")
        return [width, height] if width.positive? && height.positive?
      elsif data.start_with?("\xFF\xD8".b)
        return jpeg_dimensions(data)
      elsif data.start_with?("GIF87a".b) || data.start_with?("GIF89a".b)
        width, height = data[6, 4].unpack("vv")
        return [width, height] if width.positive? && height.positive?
      end

      nil
    rescue StandardError
      nil
    end

    def jpeg_dimensions(data)
      position = 2

      while position + 9 < data.bytesize
        return nil unless data.getbyte(position) == 0xFF

        position += 1 while position < data.bytesize && data.getbyte(position) == 0xFF
        marker = data.getbyte(position)
        position += 1
        return nil if marker.nil?

        # Standalone markers do not have a segment length.
        next if marker == 0x01 || (marker >= 0xD0 && marker <= 0xD9)

        if marker >= 0xC0 && marker <= 0xCF && ![0xC4, 0xC8, 0xCC].include?(marker)
          height = data[position + 3, 2].unpack1("n")
          width = data[position + 5, 2].unpack1("n")
          return [width, height] if width.positive? && height.positive?
        end

        segment_length = data[position, 2].unpack1("n")
        return nil unless segment_length && segment_length >= 2

        position += segment_length
      end

      nil
    end
  end
end

Jekyll::Hooks.register :site, :post_read do |site|
  site.posts.docs.each do |post|
    thumbnail = post.data["thumbnail"]
    next unless thumbnail.is_a?(String) && !thumbnail.empty?

    dimensions = ThumbnailLayout::ImageDimensions.for_path(
      File.join(site.source, thumbnail)
    )

    if dimensions
      width, height = dimensions
      post.data["thumbnail_width"] = width
      post.data["thumbnail_height"] = height
    end

    next if post.data["thumbnail_layout"]

    ratio = dimensions ? dimensions[0].to_f / dimensions[1] : 1.0
    post.data["thumbnail_layout"] = if ratio <= 1.15
                                     "side"
                                   elsif ratio >= 1.6
                                     "wide"
                                   else
                                     "banner"
                                   end
  end
end
