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
        <span class="cinema-meter" aria-hidden="true" style="--rating: {{ movie.rating | split: '/' | first | plus: 0 }}"></span>
        <strong>{{ movie.rating }}</strong>
      </div>
    </div>
  {% endfor %}
</div>
