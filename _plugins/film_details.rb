require 'net/http'
require 'json'

# Only missing films use Wikidata. Local entries in _data/movie-details.json
# take precedence. Set release or wikidata (e.g. Q12345) on a rating for a rewatch.
module FilmDetails
  module_function

  def api(**params)
    uri = URI('https://www.wikidata.org/w/api.php')
    uri.query = URI.encode_www_form(params.merge(format: 'json'))
    response = Net::HTTP.start(uri.host, 443, use_ssl: true, open_timeout: 3, read_timeout: 5) do |http|
      http.get(uri.request_uri, 'User-Agent' => 'KieranCinema/1.0 (https://kieran.colfer.net/)')
    end
    response.value
    JSON.parse(response.body)
  end

  def lookup(movie)
    year = (movie['release'] || movie['year']).to_i
    id = movie['wikidata']
    unless id.to_s.match?(/\AQ\d+\z/)
      results = api(action: 'wbsearchentities', search: movie['title'], language: 'en')['search']
      matches = results.select do |item|
        item['label'].to_s.casecmp?(movie['title']) &&
          item['description'].to_s.match?(/\b#{year}\b.*\bfilm\b/i)
      end
      return unless matches.one?
      id = matches.first['id']
    end
    claims = api(action: 'wbgetentities', ids: id, props: 'claims').dig('entities', id, 'claims')
    values = lambda do |property|
      Array(claims[property]).reject { |s| s['rank'] == 'deprecated' }
                             .filter_map { |s| s.dig('mainsnak', 'datavalue', 'value') }
    end
    directors = values.call('P57').first(3).map { |v| v['id'] }
    cast = values.call('P161').first(4).map { |v| v['id'] }
    people = (directors + cast).uniq
    names = people.empty? ? {} : api(action: 'wbgetentities', ids: people.join('|'), props: 'labels', languages: 'en')['entities']
    label = ->(person) { names.dig(person, 'labels', 'en', 'value') }
    duration = values.call('P2047').find { |v| v['unit'].end_with?('/Q7727') }
    {
      'release' => values.call('P577').first&.dig('time')&.slice(1, 4),
      'director' => directors.filter_map(&label), 'cast' => cast.filter_map(&label),
      'minutes' => duration && duration['amount'].to_i,
      'imdb' => values.call('P345').first, 'rottenTomatoes' => values.call('P1258').find { |id| id.start_with?('m/') }
    }.compact
  end
end

Jekyll::Hooks.register :site, :post_read do |site|
  details = site.data.fetch('movie-details')
  site.data.fetch('movie-ratings').each do |movie|
    key = "#{movie['year']}|#{movie['title']}"
    next if details.key?(key)
    begin
      details[key] = FilmDetails.lookup(movie) || {}
    rescue StandardError => error
      Jekyll.logger.warn 'Film details:', "#{key} unavailable (#{error.class})"
    end
  end
end
