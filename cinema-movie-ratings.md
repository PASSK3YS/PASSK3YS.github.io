---
layout: cinema
title: Cinema Movie Ratings
permalink: /cinema-movie-ratings/
---

<div class="cinema-ratings">
  {% for movie in site.data["movie-ratings"] %}
    <div class="movie-row" data-year="{{ movie.year }}">
      <div class="movie-info">
        <h2 class="movie-title">{{ movie.title | escape }}</h2>
        <p class="movie-genres">{{ movie.genres | join: " · " | escape }}</p>
      </div>
      <p class="movie-date">Watched: <span>{{ movie.notes | remove_first: "Watched " | escape }}</span></p>
      <div class="cinema-score">
        {% assign score = movie.rating | split: '/' | first | plus: 0 %}
        <span class="cinema-meter {% if score >= 9 %}score-top{% elsif score >= 7 %}score-high{% elsif score >= 5 %}score-mid{% else %}score-low{% endif %}" aria-hidden="true" style="--rating: {{ score }}"></span>
        <strong>{{ movie.rating }}</strong>
      </div>
    </div>
  {% endfor %}
</div>
