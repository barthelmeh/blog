(function () {
  var GRID = 80;
  var HUES = ["#6E7F62", "#6A7C8C", "#A36B52"];
  var grainCache = new Map();

  function hashSlug(slug) {
    var h = 0;
    for (var i = 0; i < slug.length; i++) {
      h = slug.charCodeAt(i) + (h << 6) + (h << 16) - h;
    }
    return h >>> 0;
  }

  function hueFor(slug) {
    return HUES[hashSlug(slug) % HUES.length];
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hexToRgb(hex) {
    var n = parseInt(hex.slice(1), 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function mix(a, b, t) {
    var A = hexToRgb(a);
    var B = hexToRgb(b);
    var r = Math.round(A.r + (B.r - A.r) * t);
    var g = Math.round(A.g + (B.g - A.g) * t);
    var bl = Math.round(A.b + (B.b - A.b) * t);
    return (
      "#" +
      [r, g, bl]
        .map(function (v) {
          return v.toString(16).padStart(2, "0");
        })
        .join("")
    );
  }

  function rgba(hex, alpha) {
    var c = hexToRgb(hex);
    return "rgba(" + c.r + ", " + c.g + ", " + c.b + ", " + alpha + ")";
  }

  function prefersStill() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function grainFor(slug, cssW, cssH, dpr) {
    var key = slug + "@" + cssW + "x" + cssH + "@" + dpr;
    var cached = grainCache.get(key);
    if (cached) return cached;

    var hex = hueFor(slug);
    var off = document.createElement("canvas");
    off.width = Math.max(1, Math.round(cssW * dpr));
    off.height = Math.max(1, Math.round(cssH * dpr));
    var g = off.getContext("2d");
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = hex;
    g.fillRect(0, 0, cssW, cssH);

    var rand = mulberry32(hashSlug(slug));
    var count = Math.floor(cssW * cssH * 0.075);
    for (var i = 0; i < count; i++) {
      var x = Math.floor(rand() * cssW);
      var y = Math.floor(rand() * cssH);
      var lighter = rand() > 0.42;
      var amt = 0.18 + rand() * 0.4;
      g.fillStyle = lighter
        ? mix(hex, "#F6F3EC", amt)
        : mix(hex, "#1C1A17", amt * 0.72);
      g.fillRect(x, y, 1, 1);
    }

    grainCache.set(key, { canvas: off, hex: hex });
    return grainCache.get(key);
  }

  function drawWash(ctx, w, h, hex, t) {
    var travel = 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
    var cx = w * (0.16 + 0.68 * travel);
    var cy = h * (0.38 + 0.26 * Math.sin(t * Math.PI * 2));
    var radius = Math.max(w, h) * 0.72;
    var light = mix(hex, "#F7F4EE", 0.62);
    var grad = ctx.createRadialGradient(cx, cy, radius * 0.04, cx, cy, radius);
    grad.addColorStop(0, rgba(light, 0.72));
    grad.addColorStop(0.42, rgba(light, 0.28));
    grad.addColorStop(1, rgba(light, 0));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }

  function makePainter(canvas) {
    var state = {
      slug: "",
      cssW: 0,
      cssH: 0,
      dpr: 1,
      raf: 0,
      running: false,
      start: 0,
    };

    function paint(now) {
      if (!state.slug) return;
      var pack = grainFor(state.slug, state.cssW, state.cssH, state.dpr);
      var ctx = canvas.getContext("2d");
      ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
      ctx.clearRect(0, 0, state.cssW, state.cssH);
      ctx.drawImage(pack.canvas, 0, 0, state.cssW, state.cssH);
      var duration = 8000 + (hashSlug(state.slug) % 4001);
      var t = prefersStill() ? 0.22 : ((now - state.start) % duration) / duration;
      drawWash(ctx, state.cssW, state.cssH, pack.hex, t);
    }

    function loop(now) {
      if (!state.running) return;
      paint(now);
      state.raf = window.requestAnimationFrame(loop);
    }

    return {
      show: function (slug, cssW, cssH) {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var same =
          state.slug === slug &&
          state.cssW === cssW &&
          state.cssH === cssH &&
          state.dpr === dpr &&
          state.running;
        state.slug = slug;
        state.cssW = cssW;
        state.cssH = cssH;
        state.dpr = dpr;
        canvas.width = Math.max(1, Math.round(cssW * dpr));
        canvas.height = Math.max(1, Math.round(cssH * dpr));
        canvas.style.width = cssW + "px";
        canvas.style.height = cssH + "px";
        if (!state.start) state.start = performance.now();
        paint(performance.now());
        canvas.hidden = false;
        if (prefersStill()) {
          state.running = false;
          window.cancelAnimationFrame(state.raf);
          return;
        }
        if (!same) {
          state.running = true;
          window.cancelAnimationFrame(state.raf);
          state.raf = window.requestAnimationFrame(loop);
        }
      },
      hide: function () {
        state.running = false;
        window.cancelAnimationFrame(state.raf);
        canvas.hidden = true;
      },
      repaint: function () {
        if (canvas.hidden || !state.slug) return;
        this.show(state.slug, state.cssW, state.cssH);
      },
    };
  }

  function docTop(el) {
    var rect = el.getBoundingClientRect();
    return rect.top + window.scrollY;
  }

  function docRight(el) {
    return el.getBoundingClientRect().right + window.scrollX;
  }

  function overlaps(a, b) {
    return !(
      a.right <= b.left ||
      a.left >= b.right ||
      a.bottom <= b.top ||
      a.top >= b.bottom
    );
  }

  function box(el) {
    var r = el.getBoundingClientRect();
    return {
      left: r.left + window.scrollX,
      top: r.top + window.scrollY,
      right: r.right + window.scrollX,
      bottom: r.bottom + window.scrollY,
    };
  }

  var essayCanvas = document.querySelector("[data-essay-plate]");
  var hoverCanvas = document.querySelector("[data-hover-plate]");
  var essayPainter = essayCanvas ? makePainter(essayCanvas) : null;
  var hoverPainter = hoverCanvas ? makePainter(hoverCanvas) : null;
  var hovered = null;
  var focused = null;

  function placeEssay() {
    if (!essayCanvas || !essayPainter) return;
    var title = document.querySelector(".essay h1");
    var head = document.querySelector(".essay-head");
    var prose = document.querySelector(".essay .prose");
    if (!title || !head) return;

    var cssW = 240 - 1;
    var cssH = 280 - 1;
    var label = head.querySelector(".label");
    var contents = head.querySelector(".contents");
    var rightEdge = docRight(title);
    if (contents) rightEdge = Math.max(rightEdge, docRight(contents));
    var col = Math.ceil((rightEdge + 24) / GRID);
    if (col * GRID + 1 - rightEdge < 48) col += 1;
    var row = Math.floor(docTop(title) / GRID);
    var left = col * GRID + 1;
    var top = row * GRID + 1;
    var viewRight = window.scrollX + document.documentElement.clientWidth;
    var fits = left + cssW < viewRight - 12;

    if (label) {
      var labelBox = box(label);
      var plateBox = {
        left: left,
        top: top,
        right: left + cssW,
        bottom: top + cssH,
      };
      if (overlaps(plateBox, labelBox)) {
        row += 1;
        top = row * GRID + 1;
      }
    }

    if (!fits) {
      var below = head.getBoundingClientRect().bottom + window.scrollY + 20;
      row = Math.ceil(below / GRID);
      var headLeft = head.getBoundingClientRect().left + window.scrollX;
      col = Math.floor(headLeft / GRID);
      if (col < 0) col = 0;
      left = col * GRID + 1;
      top = row * GRID + 1;
      if (prose) {
        var headBottom = head.getBoundingClientRect().bottom + window.scrollY;
        var extra = top + cssH - headBottom + 36;
        prose.style.marginTop = Math.max(extra, 48) + "px";
      }
    } else if (prose) {
      prose.style.marginTop = "";
    }

    essayCanvas.style.left = left + "px";
    essayCanvas.style.top = top + "px";
    essayPainter.show(essayCanvas.getAttribute("data-slug"), cssW, cssH);
  }

  function activeLink() {
    return hovered || focused;
  }

  function lineBoxes() {
    var nodes = document.querySelectorAll(
      ".mast-name, .nav a, .label, h1, h2, h3, p, time, blockquote, pre, .contents a"
    );
    var boxes = [];
    Array.prototype.forEach.call(nodes, function (node) {
      var range = document.createRange();
      range.selectNodeContents(node);
      var rects = range.getClientRects();
      for (var i = 0; i < rects.length; i++) {
        var r = rects[i];
        if (r.width < 1 || r.height < 1) continue;
        boxes.push({
          left: r.left + window.scrollX - 8,
          top: r.top + window.scrollY - 6,
          right: r.right + window.scrollX + 8,
          bottom: r.bottom + window.scrollY + 6,
        });
      }
    });
    return boxes;
  }

  function findOpenCell(preferLeft, preferTop, anchorTop, css, texts) {
    var viewRight = window.scrollX + document.documentElement.clientWidth;
    var maxCol = Math.floor((viewRight - css - 4) / GRID);
    var best = null;
    var baseRow = Math.max(0, Math.floor(preferTop / GRID));
    for (var row = Math.max(0, baseRow - 1); row <= baseRow + 8; row++) {
      for (var col = 0; col <= maxCol; col++) {
        var left = col * GRID + 1;
        var top = row * GRID + 1;
        var plate = { left: left, top: top, right: left + css, bottom: top + css };
        var hit = false;
        for (var i = 0; i < texts.length; i++) {
          if (overlaps(plate, texts[i])) {
            hit = true;
            break;
          }
        }
        if (hit) continue;
        var dx = left - preferLeft;
        var dy = top - preferTop;
        var score = Math.abs(dy) * 3 + Math.abs(dx);
        if (dx < 0) score += 600;
        if (plate.bottom < anchorTop) score += 900;
        if (!best || score < best.score) best = { left: left, top: top, score: score };
      }
    }
    return best;
  }

  function placeHover(link) {
    if (!hoverCanvas || !hoverPainter || !link) return;
    var entry = link.closest(".feature, .row") || link;
    var css = GRID - 1;
    var texts = lineBoxes();
    var linkBox = box(link);
    var textRight = linkBox.right;
    var kin = entry.querySelectorAll("h1, h2, .dek, time, .meta");
    Array.prototype.forEach.call(kin, function (node) {
      var range = document.createRange();
      range.selectNodeContents(node);
      var rects = range.getClientRects();
      for (var i = 0; i < rects.length; i++) {
        textRight = Math.max(textRight, rects[i].right + window.scrollX);
      }
    });
    var preferLeft = textRight + 12;
    var preferTop =
      Math.floor((linkBox.top + linkBox.bottom) / 2 / GRID) * GRID + 1;
    var spot = findOpenCell(preferLeft, preferTop, linkBox.top, css, texts);
    if (!spot) {
      hoverPainter.hide();
      return;
    }
    hoverCanvas.style.left = spot.left + "px";
    hoverCanvas.style.top = spot.top + "px";
    hoverPainter.show(link.getAttribute("data-slug"), css, css);
  }

  function syncHover() {
    var link = activeLink();
    if (!link) {
      if (hoverPainter) hoverPainter.hide();
      return;
    }
    placeHover(link);
  }

  if (hoverCanvas) {
    var links = document.querySelectorAll("a[data-slug]");
    links.forEach(function (link) {
      link.addEventListener("mouseenter", function () {
        hovered = link;
        syncHover();
      });
      link.addEventListener("mouseleave", function () {
        if (hovered === link) hovered = null;
        syncHover();
      });
      link.addEventListener("focus", function () {
        focused = link;
        syncHover();
      });
      link.addEventListener("blur", function () {
        if (focused === link) focused = null;
        syncHover();
      });
    });
  }

  if (essayCanvas) {
    placeEssay();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(placeEssay);
    }
    window.addEventListener("load", placeEssay);
  }

  var resizeTimer = 0;
  window.addEventListener("resize", function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      if (essayCanvas) placeEssay();
      if (activeLink()) placeHover(activeLink());
    }, 60);
  });

  var motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.addEventListener) {
    motion.addEventListener("change", function () {
      if (essayPainter) essayPainter.repaint();
      if (hoverPainter && activeLink()) hoverPainter.repaint();
    });
  }
})();
