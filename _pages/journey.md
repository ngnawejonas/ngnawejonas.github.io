---
layout: splash
title: "Research Journey"
permalink: /journey/
author_profile: false
---

# Research Journey
{: .journey-title}

People · Places · Ideas · Connections · Discoveries
{: .journey-sub}

<div class="journey" id="journey" data-world="/assets/journey/countries-110m.json" data-world-detail="/assets/journey/countries-50m.json">
  <div class="journey__map">
    <svg id="journey-svg" class="journey__svg" role="img" aria-label="World map of the places on my research journey. The same places are listed below the map."></svg>
    <noscript>
      <p class="journey__noscript">Enable JavaScript to explore the interactive world map. All 25 stops on this research journey are listed below.</p>
    </noscript>
    <div class="journey__controls">
      <button type="button" class="journey__btn" data-journey-zoom="in" aria-label="Zoom in" title="Zoom in">+</button>
      <button type="button" class="journey__btn" data-journey-zoom="out" aria-label="Zoom out" title="Zoom out">−</button>
      <button type="button" class="journey__btn journey__btn--text" data-journey-zoom="reset">Reset</button>
    </div>
    <div class="journey__legend" aria-hidden="true"><span class="journey__legend-line"></span>Travel route</div>
  </div>

  <div class="journey__detail" id="journey-detail" aria-live="polite" hidden></div>

  {% comment %} One tile per place. A sketch named after the place number (01.png … or .svg) in assets/journey/towns/ fills the tile. {% endcomment %}
  {% assign towns = site.static_files | where_exp: "f", "f.path contains '/assets/journey/towns/'" %}
  <ul class="journey__towns">
    {% for place in site.data.journey.places %}
      {% assign num = place.n | prepend: "0" | slice: -2, 2 %}
      {% assign symbol = towns | where: "basename", num | first %}
      <li><button type="button" class="journey__town" data-journey-place="{{ place.n }}" title="{{ place.name }}, {{ place.country }}"><span class="journey__town-art">{% if symbol %}<img src="{{ symbol.path }}" alt="" loading="lazy">{% endif %}<span class="journey__num">{{ place.n }}</span></span><span class="journey__town-name">{{ place.name }}</span></button></li>
    {% endfor %}
  </ul>
</div>

<p class="journey__hint">Drag to move, pinch or use the buttons to zoom, and select a place to fly there.</p>

<script type="application/json" id="journey-data">{{ site.data.journey | jsonify }}</script>
<script src="/assets/journey/d3.min.js" defer></script>
<script src="/assets/journey/topojson-client.min.js" defer></script>
<script src="/assets/journey/journey.js" defer></script>
