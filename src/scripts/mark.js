(function () {
  var INK = "#1C2422";
  var ACCENT = "#1A6B62";
  var SVG_NS = "http://www.w3.org/2000/svg";
  var DURATION = 8000;
  var motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var reduced = motion.matches;
  var running = new Set();
  var rafId = 0;

  function hashString(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(a) {
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function controlPoints(slug, width, height) {
    var rand = mulberry32(hashString(slug));
    var n = 7;
    var padX = 1.5;
    var top = Math.max(4, height * 0.16);
    var bot = height - top;
    var y = top + rand() * (bot - top);
    var bumpAt = 1 + Math.floor(rand() * (n - 2));
    var bumpDir = rand() < 0.5 ? -1 : 1;
    var pts = [];

    for (var i = 0; i < n; i++) {
      var x = padX + (i / (n - 1)) * (width - padX * 2);
      var drift = (rand() - 0.45) * height * 0.42;
      y = Math.min(bot, Math.max(top, y + drift));
      if (i === bumpAt) {
        y = Math.min(bot, Math.max(top, y + bumpDir * height * 0.3));
      }
      pts.push([x, y]);
    }

    var minY = pts[0][1];
    var maxY = pts[0][1];
    for (var j = 1; j < pts.length; j++) {
      if (pts[j][1] < minY) minY = pts[j][1];
      if (pts[j][1] > maxY) maxY = pts[j][1];
    }
    var span = maxY - minY;
    var want = (bot - top) * 0.72;
    if (span > 0.5 && span < want) {
      var mid = (minY + maxY) / 2;
      var scale = want / span;
      for (var k = 0; k < pts.length; k++) {
        pts[k][1] = Math.min(bot, Math.max(top, mid + (pts[k][1] - mid) * scale));
      }
    }
    return pts;
  }

  function cr(p0, p1, p2, p3, t) {
    var t2 = t * t;
    var t3 = t2 * t;
    var x =
      0.5 *
      (2 * p1[0] +
        (-p0[0] + p2[0]) * t +
        (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
        (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
    var y =
      0.5 *
      (2 * p1[1] +
        (-p0[1] + p2[1]) * t +
        (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
        (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
    return [x, y];
  }

  function smooth(pts) {
    var out = [];
    var n = pts.length;
    var per = 8;
    for (var i = 0; i < n - 1; i++) {
      var p0 = pts[Math.max(0, i - 1)];
      var p1 = pts[i];
      var p2 = pts[i + 1];
      var p3 = pts[Math.min(n - 1, i + 2)];
      for (var s = 0; s < per; s++) out.push(cr(p0, p1, p2, p3, s / per));
    }
    out.push(pts[n - 1]);
    for (var j = 1; j < out.length; j++) {
      if (out[j][0] < out[j - 1][0]) out[j][0] = out[j - 1][0];
    }
    return out;
  }

  function measure(pts) {
    var seg = [];
    var total = 0;
    for (var i = 1; i < pts.length; i++) {
      var len = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      seg.push(len);
      total += len;
    }
    return { pts: pts, seg: seg, total: total || 1 };
  }

  function pointAt(geom, u) {
    var dist = Math.min(Math.max(u, 0), 0.9999) * geom.total;
    var acc = 0;
    for (var i = 0; i < geom.seg.length; i++) {
      var len = geom.seg[i];
      if (acc + len >= dist) {
        var f = len === 0 ? 0 : (dist - acc) / len;
        var a = geom.pts[i];
        var b = geom.pts[i + 1];
        return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
      }
      acc += len;
    }
    var last = geom.pts[geom.pts.length - 1];
    return [last[0], last[1]];
  }

  function placeDot(el, u) {
    if (!el._geom) return;
    var p = pointAt(el._geom, u);
    var dot = el.querySelector("circle");
    if (!dot) return;
    dot.setAttribute("cx", p[0].toFixed(2));
    dot.setAttribute("cy", p[1].toFixed(2));
  }

  function draw(el, width, height) {
    var slug = el.getAttribute("data-slug") || "notes";
    var pts = smooth(controlPoints(slug, width, height));
    var pad = 3;
    for (var i = 0; i < pts.length; i++) {
      if (pts[i][1] < pad) pts[i][1] = pad;
      if (pts[i][1] > height - pad) pts[i][1] = height - pad;
    }

    var d = "";
    for (var j = 0; j < pts.length; j++) {
      d += (j === 0 ? "M" : "L") + pts[j][0].toFixed(2) + " " + pts[j][1].toFixed(2);
    }

    var svg = el.querySelector("svg");
    if (!svg) {
      svg = document.createElementNS(SVG_NS, "svg");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("focusable", "false");
      var path = document.createElementNS(SVG_NS, "path");
      var dot = document.createElementNS(SVG_NS, "circle");
      svg.append(path, dot);
      el.append(svg);
    }

    svg.setAttribute("viewBox", "0 0 " + width + " " + height);
    svg.setAttribute("width", String(width));
    svg.setAttribute("height", String(height));

    var pathEl = svg.querySelector("path");
    pathEl.setAttribute("d", d);
    pathEl.setAttribute("fill", "none");
    pathEl.setAttribute("stroke", INK);
    pathEl.setAttribute("stroke-width", "1");
    pathEl.setAttribute("stroke-linecap", "round");
    pathEl.setAttribute("stroke-linejoin", "round");
    pathEl.setAttribute("vector-effect", "non-scaling-stroke");

    var dotEl = svg.querySelector("circle");
    dotEl.setAttribute("r", "2");
    dotEl.setAttribute("fill", ACCENT);

    el._geom = measure(pts);
    placeDot(el, reduced ? 0 : progress(el));
  }

  function progress(el) {
    if (!el._t0) return 0;
    return ((performance.now() - el._t0) % DURATION) / DURATION;
  }

  function loop(now) {
    running.forEach(function (el) {
      if (!el._t0) el._t0 = now;
      placeDot(el, ((now - el._t0) % DURATION) / DURATION);
    });
    rafId = running.size ? requestAnimationFrame(loop) : 0;
  }

  function start(el, reset) {
    if (reduced || !el._geom) {
      placeDot(el, 0);
      return;
    }
    if (reset || !el._t0) el._t0 = performance.now();
    running.add(el);
    if (!rafId) rafId = requestAnimationFrame(loop);
  }

  function stop(el) {
    running.delete(el);
  }

  function showHover(el) {
    document.querySelectorAll('[data-mark][data-mode="hover"].is-on').forEach(function (other) {
      if (other !== el) hideHover(other);
    });
    el.classList.add("is-on");
    var width = el.clientWidth || (el.parentElement ? el.parentElement.clientWidth : 0);
    if (width > 1) draw(el, width, 36);
    start(el, true);
  }

  function hideHover(el) {
    el.classList.remove("is-on");
    stop(el);
  }

  function bindHover(el) {
    var row = el.closest(".index-row");
    var link = row ? row.querySelector(".row-title") : null;
    if (!link) return;

    function leave(event) {
      var next = event.relatedTarget;
      if (next && (link.contains(next) || el.contains(next))) return;
      hideHover(el);
    }

    link.addEventListener("mouseenter", function () {
      showHover(el);
    });
    link.addEventListener("mouseleave", leave);
    el.addEventListener("mouseenter", function () {
      showHover(el);
    });
    el.addEventListener("mouseleave", leave);
    link.addEventListener("focus", function () {
      showHover(el);
    });
    link.addEventListener("blur", function () {
      hideHover(el);
    });
  }

  function mountLive(el) {
    var width = el.clientWidth;
    var height = el.clientHeight;
    if (width < 2 || height < 2) return;
    draw(el, width, height);
    start(el, !el._t0);
  }

  function bindContents() {
    var nav = document.querySelector(".contents");
    if (!nav || !("IntersectionObserver" in window)) return;

    var links = Array.prototype.slice.call(nav.querySelectorAll("a"));
    var sections = links
      .map(function (a) {
        return document.getElementById(a.getAttribute("href").slice(1));
      })
      .filter(Boolean);
    if (!sections.length) return;

    var inView = new Set();

    function setActive(id) {
      links.forEach(function (a) {
        var on = a.getAttribute("href") === "#" + id;
        a.classList.toggle("is-active", on);
        if (on) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }

    function choose() {
      var line = window.innerHeight * 0.22;
      var best = null;
      var bestScore = Infinity;
      sections.forEach(function (section) {
        if (!inView.has(section.id)) return;
        var top = section.getBoundingClientRect().top;
        var score = top <= line ? line - top : 10000 + (top - line);
        if (score < bestScore) {
          bestScore = score;
          best = section.id;
        }
      });
      if (best) setActive(best);
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) inView.add(entry.target.id);
          else inView.delete(entry.target.id);
        });
        choose();
      },
      { rootMargin: "-8% 0px -42% 0px", threshold: [0, 0.2, 1] }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
    setActive(sections[0].id);
  }

  function init() {
    var marks = document.querySelectorAll("[data-mark]");
    if (!marks.length && !document.querySelector(".contents")) return;

    var ro = "ResizeObserver" in window ? new ResizeObserver(function (entries) {
      entries.forEach(function (entry) {
        var el = entry.target;
        var width = Math.round(entry.contentRect.width);
        if (width < 2) return;
        if (el.getAttribute("data-mode") === "live") {
          var height = Math.round(el.clientHeight);
          if (height < 2) return;
          draw(el, width, height);
          start(el, false);
        } else if (el.classList.contains("is-on")) {
          draw(el, width, 36);
          start(el, false);
        }
      });
    }) : null;

    marks.forEach(function (el) {
      if (ro) ro.observe(el);
      if (el.getAttribute("data-mode") === "live") mountLive(el);
      else bindHover(el);
    });

    bindContents();

    if (motion.addEventListener) {
      motion.addEventListener("change", function () {
        reduced = motion.matches;
        marks.forEach(function (el) {
          var live = el.getAttribute("data-mode") === "live";
          if (reduced) {
            stop(el);
            placeDot(el, 0);
          } else if (live || el.classList.contains("is-on")) {
            start(el, true);
          }
        });
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
