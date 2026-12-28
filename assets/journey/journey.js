/* Interactive research-journey map. Data comes from _data/journey.yml. */
(function () {
  "use strict";

  var root = document.getElementById("journey");
  var dataEl = document.getElementById("journey-data");
  if (!root || !dataEl || !window.d3 || !window.topojson) return;

  var data = JSON.parse(dataEl.textContent);
  var places = data.places;

  /* On a translated page, the `fr:` block of journey.yml replaces names, countries
     and notes by place number, and month names in dates are translated. */
  var lang = (document.documentElement.lang || "en").slice(0, 2);
  var uiText = {
    reset: root.getAttribute("data-label-reset") || "Reset view",
    connected: root.getAttribute("data-label-connected") || "Connected stops: "
  };
  var dateWords = [];
  try { dateWords = JSON.parse(root.getAttribute("data-date-words") || "[]"); } catch (e) { dateWords = []; }
  var translations = (lang !== "en" && data[lang]) || {};
  places.forEach(function (p) {
    var tr = translations[p.n] || {};
    ["name", "country", "note", "dates"].forEach(function (key) {
      if (tr[key]) p[key] = tr[key];
    });
    if (p.dates && !tr.dates) {
      dateWords.forEach(function (pair) { p.dates = p.dates.split(pair[0]).join(pair[1]); });
    }
  });
  var byNumber = {};
  places.forEach(function (p) { byNumber[p.n] = p; });

  var W = 960, H = 510, MAX_ZOOM = 90, MIN_FOCUS = 8, LABEL_ZOOM = 3.5, DETAIL_ZOOM = 2.5;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var svg = d3.select("#journey-svg").attr("viewBox", [0, 0, W, H].join(" "));
  var projection = d3.geoNaturalEarth1();
  /* Start on the whole world; zooming is for getting closer. */
  projection.fitExtent([[10, 10], [W - 10, H - 10]], { type: "Sphere" });
  var path = d3.geoPath(projection);

  places.forEach(function (p) {
    var xy = projection([p.lon, p.lat]);
    p.x = xy[0];
    p.y = xy[1];
  });

  /* Zoom far enough into each place that its nearest neighbour gets its own spot. */
  places.forEach(function (p) {
    var nearest = Infinity;
    places.forEach(function (q) {
      if (q !== p) nearest = Math.min(nearest, Math.hypot(p.x - q.x, p.y - q.y));
    });
    p.focus = Math.min(MAX_ZOOM, Math.max(MIN_FOCUS, 36 / nearest));
  });

  /* Where each name tag sits relative to its place: [dx, dy, side the name extends to].
     Hand-placed, as on the illustrated poster, so clustered places stay readable. */
  var TAGS = {
    1: [22, -6, "r"], 2: [8, 24, "r"], 3: [-10, -26, "r"], 4: [22, -2, "r"],
    5: [-14, -28, "l"], 6: [-22, -6, "l"], 7: [-26, 38, "l"], 8: [14, -34, "r"],
    9: [26, 0, "r"], 10: [-22, -4, "l"], 11: [8, -24, "r"], 12: [16, 22, "r"],
    13: [-26, 18, "l"], 14: [-26, -2, "l"], 15: [-26, -22, "l"], 16: [30, 4, "r"],
    17: [14, 26, "r"], 18: [-12, 24, "l"], 19: [24, -14, "r"], 20: [-24, 18, "l"],
    21: [-22, 18, "l"], 22: [22, 0, "r"],
    23: [-24, -2, "l"], 24: [22, 0, "r"], 25: [10, -28, "r"]
  };
  places.forEach(function (p) { p.tag = TAGS[p.n] || [22, 0, "r"]; });

  var GEO_LABELS = [
    { text: "North America", at: [-100, 30], kind: "land" },
    { text: "South America", at: [-58, -10], kind: "land" },
    { text: "Europe", at: [62, 58], kind: "land" },
    { text: "Africa", at: [8, 22], kind: "land" },
    { text: "Asia", at: [92, 44], kind: "land" },
    { text: "Australia", at: [134, -25], kind: "land" },
    { text: "Pacific Ocean", at: [-140, -4], kind: "ocean" },
    { text: "Atlantic Ocean", at: [-42, 20], kind: "ocean" },
    { text: "Indian Ocean", at: [80, -24], kind: "ocean" }
  ];
  /* Translated region names, keyed by the English name; each space starts a new line. */
  var geoNames = {};
  try { geoNames = JSON.parse(root.getAttribute("data-geo-labels") || "{}") || {}; } catch (e) { geoNames = {}; }
  GEO_LABELS.forEach(function (d) { if (geoNames[d.text]) d.text = geoNames[d.text]; });

  /* Paint: a blue ocean, and land shaded by latitude (green, sand, green, ice).
     Parallels are horizontal in this projection, so a vertical gradient follows them. */
  var defs = svg.append("defs");
  var ocean = defs.append("radialGradient").attr("id", "journey-ocean")
    .attr("gradientUnits", "userSpaceOnUse").attr("cx", W / 2).attr("cy", H * 0.42).attr("r", W * 0.6);
  [[0, "#8fd0f6"], [0.55, "#56aeea"], [1, "#2f8bdc"]].forEach(function (s) {
    ocean.append("stop").attr("offset", s[0]).attr("stop-color", s[1]);
  });
  var landPaint = defs.append("linearGradient").attr("id", "journey-land")
    .attr("gradientUnits", "userSpaceOnUse").attr("x1", 0).attr("x2", 0).attr("y1", 0).attr("y2", H);
  [[85, "#f6f9f7"], [72, "#e3ecd9"], [60, "#bcd8a2"], [48, "#a6d088"], [38, "#c7da9c"],
   [28, "#f0dfae"], [18, "#f1dca6"], [11, "#bcd98a"], [0, "#8ccb6e"], [-10, "#a3d17c"],
   [-21, "#e6d9a2"], [-30, "#ead9a6"], [-40, "#b3d490"], [-54, "#cadfb4"], [-64, "#f4f8f8"],
   [-90, "#ffffff"]].forEach(function (s) {
    landPaint.append("stop").attr("offset", projection([0, s[0]])[1] / H).attr("stop-color", s[1]);
  });
  var haze = defs.append("linearGradient").attr("id", "journey-haze")
    .attr("x1", 0).attr("x2", 0).attr("y1", 0).attr("y2", 1);
  [[0, 0.5], [0.09, 0], [0.84, 0], [1, 0.9]].forEach(function (s) {
    haze.append("stop").attr("offset", s[0]).attr("stop-color", "#fff").attr("stop-opacity", s[1]);
  });

  var scene = svg.append("g");
  scene.append("rect").attr("class", "journey__ocean").attr("width", W).attr("height", H);
  var shelfLayer = scene.append("g");
  var landLayer = scene.append("g");
  scene.append("rect").attr("class", "journey__haze").attr("width", W).attr("height", H);
  scene.append("g").selectAll("text")
    .data(GEO_LABELS)
    .enter().append("text")
    .attr("class", function (d) { return "journey__geo journey__geo--" + d.kind; })
    .attr("transform", function (d) { return "translate(" + projection(d.at) + ")"; })
    .each(function (d) {
      var words = d.text.split(" "), el = d3.select(this);
      words.forEach(function (w, i) {
        el.append("tspan").attr("x", 0).attr("dy", i ? "1.15em" : (words.length > 1 ? "-0.3em" : "0.35em")).text(w);
      });
    });
  var routeLayer = scene.append("g");
  var markerLayer = scene.append("g");

  /* Routes: straight lines on the globe, so they curve on the map. */
  var routes = routeLayer.selectAll("path")
    .data(data.routes)
    .enter().append("path")
    .attr("class", "journey__route")
    .attr("d", function (r) {
      var a = byNumber[r[0]], b = byNumber[r[1]];
      return path({ type: "LineString", coordinates: [[a.lon, a.lat], [b.lon, b.lat]] });
    });

  if (!reduceMotion) {
    routes.each(function (r, i) {
      var len = this.getTotalLength();
      d3.select(this)
        .attr("stroke-dasharray", len + " " + len)
        .attr("stroke-dashoffset", len)
        .transition().delay(300 + i * 60).duration(900)
        .attr("stroke-dashoffset", 0)
        .on("end", function () {
          d3.select(this).attr("stroke-dasharray", null).attr("stroke-dashoffset", null);
        });
    });
  }

  /* Markers keep their size on screen while the map zooms underneath. */
  var markers = markerLayer.selectAll("g")
    .data(places)
    .enter().append("g")
    .attr("class", "journey__marker")
    .attr("tabindex", 0)
    .attr("role", "button")
    .attr("aria-label", function (p) { return p.n + ". " + p.name + ", " + p.country; })
    .attr("transform", function (p) { return "translate(" + p.x + "," + p.y + ")"; });

  var leaders = markers.append("line").attr("class", "journey__leader");
  markers.append("circle").attr("class", "journey__anchor").attr("r", 3);
  var tags = markers.append("g").attr("class", "journey__tag");
  var pills = tags.append("rect").attr("class", "journey__pill").attr("y", -10).attr("height", 20).attr("rx", 4);
  var labels = tags.append("text")
    .attr("class", "journey__label")
    .attr("dy", "0.35em")
    .attr("x", function (p) { return p.tag[2] === "l" ? -15 : 15; })
    .attr("text-anchor", function (p) { return p.tag[2] === "l" ? "end" : "start"; })
    .text(function (p) { return p.name; });
  var dots = tags.append("g").attr("class", "journey__dot");
  dots.append("circle").attr("r", 9.5);
  dots.append("text").attr("class", "journey__dot-num").attr("dy", "0.35em").text(function (p) { return p.n; });

  function sizePills() {
    labels.each(function (p) { p.textWidth = this.getComputedTextLength(); });
    pills
      .attr("x", function (p) { return p.tag[2] === "l" ? -(15 + p.textWidth + 7) : -11; })
      .attr("width", function (p) { return 11 + 15 + p.textWidth + 7; });
  }

  /* The SVG shrinks on narrow screens; scale markers back up so they stay tappable. */
  var current = d3.zoomIdentity;
  function markerScale() {
    var width = svg.node().getBoundingClientRect().width || W;
    return Math.min(2.4, Math.max(1, W / width));
  }
  function placeMarkers() {
    var s = markerScale() / current.k;
    markers.attr("transform", function (p) {
      return "translate(" + p.x + "," + p.y + ") scale(" + s + ")";
    });
    /* Name tags need room: on a small screen they appear once the map is zoomed in. */
    var compact = current.k / markerScale() < 0.8;
    if (compact !== isCompact) {
      isCompact = compact;
      root.classList.toggle("is-compact", compact);
      tags.attr("transform", function (p) {
        return compact ? null : "translate(" + p.tag[0] + "," + p.tag[1] + ")";
      });
      leaders
        .attr("x2", function (p) { return compact ? 0 : p.tag[0]; })
        .attr("y2", function (p) { return compact ? 0 : p.tag[1]; });
    }
  }
  var isCompact = null;

  var zoom = d3.zoom()
    .scaleExtent([1, MAX_ZOOM])
    .translateExtent([[0, 0], [W, H]])
    /* Leave the mouse wheel to the page unless Ctrl/Cmd is held (pinch on a trackpad). */
    .filter(function (event) {
      if (event.type === "wheel") return event.ctrlKey || event.metaKey;
      return !event.button;
    })
    .on("zoom", function (event) {
      current = event.transform;
      scene.attr("transform", current);
      placeMarkers();
      root.classList.toggle("is-zoomed", current.k >= LABEL_ZOOM);
      if (current.k >= DETAIL_ZOOM && typeof loadDetail === "function") loadDetail();
    });

  svg.call(zoom).on("dblclick.zoom", null);

  function move(transform) {
    svg.transition().duration(reduceMotion ? 0 : 750).call(zoom.transform, transform);
  }

  var buttons = {};
  root.querySelectorAll("[data-journey-place]").forEach(function (btn) {
    var key = btn.getAttribute("data-journey-place");
    (buttons[key] = buttons[key] || []).push(btn);
  });

  var detailEl = document.getElementById("journey-detail");
  var neighbors = {};
  data.routes.forEach(function (r) {
    (neighbors[r[0]] = neighbors[r[0]] || []).push(r[1]);
    (neighbors[r[1]] = neighbors[r[1]] || []).push(r[0]);
  });

  function renderDetail(n) {
    if (!detailEl) return;
    if (n == null || !byNumber[n]) {
      detailEl.hidden = true;
      detailEl.innerHTML = "";
      return;
    }
    var p = byNumber[n];
    var connected = (neighbors[n] || [])
      .map(function (id) { return byNumber[id]; })
      .filter(Boolean);

    detailEl.innerHTML = "";

    var head = document.createElement("div");
    head.className = "journey__detail-head";

    var titleWrap = document.createElement("div");
    titleWrap.className = "journey__detail-title-wrap";

    var badge = document.createElement("span");
    badge.className = "journey__detail-num";
    badge.textContent = String(p.n);
    titleWrap.appendChild(badge);

    var title = document.createElement("strong");
    title.className = "journey__detail-name";
    title.textContent = p.name + ", " + p.country;
    titleWrap.appendChild(title);

    if (p.dates) {
      var dates = document.createElement("span");
      dates.className = "journey__detail-dates";
      dates.textContent = p.dates;
      titleWrap.appendChild(dates);
    }

    head.appendChild(titleWrap);

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "journey__detail-close";
    closeBtn.textContent = uiText.reset;
    closeBtn.addEventListener("click", function () {
      setActive(null);
      move(d3.zoomIdentity);
    });
    head.appendChild(closeBtn);
    detailEl.appendChild(head);

    if (p.note) {
      var note = document.createElement("p");
      note.className = "journey__detail-note";
      note.textContent = p.note;
      detailEl.appendChild(note);
    }

    if (connected.length) {
      var links = document.createElement("p");
      links.className = "journey__detail-links";
      var label = document.createElement("span");
      label.textContent = uiText.connected;
      links.appendChild(label);
      connected.forEach(function (target, idx) {
        if (idx > 0) links.appendChild(document.createTextNode(" · "));
        var jump = document.createElement("button");
        jump.type = "button";
        jump.className = "journey__detail-jump";
        jump.textContent = target.name;
        jump.addEventListener("click", function () { focusPlace(target.n); });
        links.appendChild(jump);
      });
      detailEl.appendChild(links);
    }

    detailEl.hidden = false;
  }

  function setActive(n) {
    markers.classed("is-active", function (p) { return p.n === n; });
    Object.keys(buttons).forEach(function (key) {
      var on = Number(key) === n;
      buttons[key].forEach(function (btn) {
        btn.classList.toggle("is-active", on);
        if (on) btn.setAttribute("aria-current", "true");
        else btn.removeAttribute("aria-current");
      });
    });
    if (n != null) {
      markers.filter(function (p) { return p.n === n; }).raise();
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", "#" + n);
      }
    } else if (window.location.hash && window.history && window.history.replaceState) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    renderDetail(n);
  }

  function setHover(n, on) {
    markers.filter(function (p) { return p.n === n; }).classed("is-hover", on).raise();
    (buttons[n] || []).forEach(function (btn) { btn.classList.toggle("is-hover", on); });
  }

  function focusPlace(n) {
    var p = byNumber[n];
    if (!p) return;
    setActive(n);
    move(d3.zoomIdentity.translate(W / 2, H / 2).scale(p.focus).translate(-p.x, -p.y));
  }

  markers
    .on("click", function (event, p) { focusPlace(p.n); })
    .on("keydown", function (event, p) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        focusPlace(p.n);
      }
    })
    .on("mouseenter focus", function (event, p) { setHover(p.n, true); })
    .on("mouseleave blur", function (event, p) { setHover(p.n, false); });

  Object.keys(buttons).forEach(function (key) {
    var n = Number(key);
    buttons[key].forEach(function (btn) {
      btn.addEventListener("click", function () {
        focusPlace(n);
        if (btn.classList.contains("journey__town")) {
          svg.node().scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
        }
      });
      btn.addEventListener("mouseenter", function () { setHover(n, true); });
      btn.addEventListener("mouseleave", function () { setHover(n, false); });
      btn.addEventListener("focus", function () { setHover(n, true); });
      btn.addEventListener("blur", function () { setHover(n, false); });
    });
  });

  root.querySelectorAll("[data-journey-zoom]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var action = btn.getAttribute("data-journey-zoom");
      if (action === "reset") {
        setActive(null);
        move(d3.zoomIdentity);
      } else {
        svg.transition().duration(reduceMotion ? 0 : 300).call(zoom.scaleBy, action === "in" ? 2 : 0.5);
      }
    });
  });

  root.classList.add("is-ready");
  sizePills();
  placeMarkers();
  window.addEventListener("resize", placeMarkers);

  /* /journey/#14 opens the map on place 14. */
  var fromHash = /^#(\d+)$/.exec(window.location.hash);
  if (fromHash && byNumber[Number(fromHash[1])]) focusPlace(Number(fromHash[1]));

  function drawLand(world) {
    /* Pale shallows around the coasts. */
    shelfLayer.selectAll("path").remove();
    var land = topojson.merge(world, world.objects.countries.geometries);
    ["journey__shelf journey__shelf--wide", "journey__shelf"].forEach(function (cls) {
      shelfLayer.append("path").attr("class", cls).attr("d", path(land));
    });
    landLayer.selectAll("path").remove();
    landLayer.selectAll("path")
      .data(topojson.feature(world, world.objects.countries).features)
      .enter().append("path")
      .attr("class", "journey__land")
      .attr("d", path);
  }

  /* A light outline first; the detailed one is fetched only once someone zooms in. */
  d3.json(root.getAttribute("data-world")).then(function (world) {
    if (!detailLoaded) drawLand(world);
  }).catch(function () {
    /* The markers and routes still work without the coastline. */
  });

  var detailRequested = false, detailLoaded = false;
  function loadDetail() {
    if (detailRequested || !root.getAttribute("data-world-detail")) return;
    detailRequested = true;
    d3.json(root.getAttribute("data-world-detail")).then(function (world) {
      detailLoaded = true;
      drawLand(world);
    }).catch(function () {});
  }
  if (current.k >= DETAIL_ZOOM) loadDetail();
})();
