(function () {
  var INK = "rgba(44, 40, 37, 0.4)";
  var INK_ARC = "rgba(44, 40, 37, 0.32)";
  var VERMILION = "rgba(196, 69, 45, 0.88)";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function hashSlug(slug) {
    var h = 2166136261;
    for (var i = 0; i < slug.length; i++) {
      h ^= slug.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function build(slug) {
    var rnd = mulberry32(hashSlug(slug));
    var angle = -0.85 + rnd() * 1.05;
    var cx = 58 + rnd() * 34;
    var cy = 40 + rnd() * 28;
    var count = 4 + Math.floor(rnd() * 4);
    var spacing = 7.5 + rnd() * 3.5;
    var dirx = Math.cos(angle);
    var diry = Math.sin(angle);
    var nx = -diry;
    var ny = dirx;
    var strokes = [];

    for (var i = 0; i < count; i++) {
      var along = (rnd() - 0.5) * 10;
      var offset = (i - (count - 1) / 2) * spacing + (rnd() - 0.5) * 2.2;
      var half = 16 + rnd() * 18;
      var wobble = (rnd() - 0.5) * 0.14;
      var ax = Math.cos(angle + wobble);
      var ay = Math.sin(angle + wobble);
      var ox = cx + nx * offset + dirx * along;
      var oy = cy + ny * offset + diry * along;
      strokes.push({
        x1: ox - ax * half,
        y1: oy - ay * half,
        x2: ox + ax * half,
        y2: oy + ay * half,
        bow: (rnd() - 0.5) * 7,
        phase: rnd() * 0.85,
        amp: 1.6 + rnd() * 1.3,
        width: 0.55 + rnd() * 0.2,
      });
    }

    var arcCount = 1 + Math.floor(rnd() * 2);
    var arcs = [];
    for (var j = 0; j < arcCount; j++) {
      arcs.push({
        cx: cx + (rnd() - 0.5) * 22,
        cy: cy + (rnd() - 0.5) * 16,
        rx: 14 + rnd() * 20,
        ry: 7 + rnd() * 12,
        rot: angle + (rnd() - 0.5) * 0.7,
        start: rnd() * Math.PI,
        sweep: 0.85 + rnd() * 1.35,
        phase: rnd() * 0.85,
        amp: 1.4 + rnd() * 1.1,
      });
    }

    var sign = rnd() > 0.5 ? 1 : -1;
    var vAngle = angle + sign * (0.65 + rnd() * 0.45);
    var vHalf = 22 + rnd() * 16;
    var vx = cx + (rnd() - 0.5) * 16;
    var vy = cy + (rnd() - 0.5) * 12;
    var vermilion = {
      x1: vx - Math.cos(vAngle) * vHalf,
      y1: vy - Math.sin(vAngle) * vHalf,
      x2: vx + Math.cos(vAngle) * vHalf,
      y2: vy + Math.sin(vAngle) * vHalf,
      bow: (rnd() - 0.5) * 4,
      phase: 0.35,
      amp: 2.1,
      width: 0.8,
    };

    return { strokes: strokes, arcs: arcs, vermilion: vermilion };
  }

  function drift(seconds, phase, amp) {
    if (seconds == null) return 0;
    return Math.sin((seconds / 8) * Math.PI * 2 + phase) * amp;
  }

  function strokeLine(ctx, s, d, color) {
    var dx = s.x2 - s.x1;
    var dy = s.y2 - s.y1;
    var len = Math.hypot(dx, dy) || 1;
    var px = -dy / len;
    var py = dx / len;
    var mx = (s.x1 + s.x2) / 2;
    var my = (s.y1 + s.y2) / 2;
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = s.width;
    ctx.moveTo(s.x1 + px * d, s.y1 + py * d);
    ctx.quadraticCurveTo(
      mx + px * (s.bow + d),
      my + py * (s.bow + d),
      s.x2 + px * d,
      s.y2 + py * d
    );
    ctx.stroke();
  }

  function mount(canvas) {
    var slug = canvas.getAttribute("data-mark");
    var geo = build(slug);
    var ctx = canvas.getContext("2d");
    var raf = 0;
    var running = false;

    function render(seconds) {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var bw = Math.round(150 * dpr);
      var bh = Math.round(110 * dpr);
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, 150, 110);
      ctx.save();
      ctx.beginPath();
      ctx.rect(1, 1, 148, 108);
      ctx.clip();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (var i = 0; i < geo.strokes.length; i++) {
        var s = geo.strokes[i];
        strokeLine(ctx, s, drift(seconds, s.phase, s.amp), INK);
      }

      for (var j = 0; j < geo.arcs.length; j++) {
        var a = geo.arcs[j];
        var d = drift(seconds, a.phase, a.amp);
        ctx.beginPath();
        ctx.strokeStyle = INK_ARC;
        ctx.lineWidth = 0.65;
        ctx.ellipse(
          a.cx + d * 0.55,
          a.cy + d * 0.3,
          a.rx,
          a.ry,
          a.rot,
          a.start,
          a.start + a.sweep
        );
        ctx.stroke();
      }

      strokeLine(
        ctx,
        geo.vermilion,
        drift(seconds, geo.vermilion.phase, geo.vermilion.amp),
        VERMILION
      );
      ctx.restore();
    }

    function tick(now) {
      render(now / 1000);
      raf = window.requestAnimationFrame(tick);
    }

    return {
      still: function () {
        render(null);
      },
      start: function () {
        if (reduced) {
          render(null);
          return;
        }
        if (running) return;
        running = true;
        render(performance.now() / 1000);
        raf = window.requestAnimationFrame(tick);
      },
      stop: function () {
        running = false;
        if (raf) window.cancelAnimationFrame(raf);
        raf = 0;
      },
    };
  }

  var plates = [];
  document.querySelectorAll("canvas[data-mark]").forEach(function (canvas) {
    var plate = mount(canvas);
    canvas._plate = plate;
    plates.push(plate);
    if (canvas.hasAttribute("data-live")) plate.start();
    else plate.still();
  });

  var current = null;

  function show(post) {
    if (current && current !== post) {
      current.classList.add("mark-cut");
      current.classList.remove("mark-on");
      var prev = current.querySelector(".mark");
      if (prev && prev._plate) prev._plate.stop();
    }
    if (current === post) return;
    post.classList.remove("mark-cut");
    void post.offsetWidth;
    post.classList.add("mark-on");
    current = post;
    var canvas = post.querySelector(".mark");
    if (canvas && canvas._plate) canvas._plate.start();
  }

  function hide(post) {
    if (current !== post) return;
    post.classList.remove("mark-cut");
    void post.offsetWidth;
    post.classList.remove("mark-on");
    current = null;
    var canvas = post.querySelector(".mark");
    if (!canvas || !canvas._plate) return;
    var plate = canvas._plate;
    function done(event) {
      if (event.propertyName !== "opacity") return;
      canvas.removeEventListener("transitionend", done);
      if (!post.classList.contains("mark-on")) plate.stop();
    }
    canvas.addEventListener("transitionend", done);
  }

  document.querySelectorAll(".index .post-title").forEach(function (link) {
    var post = link.closest(".post");
    link.addEventListener("mouseenter", function () {
      show(post);
    });
    link.addEventListener("mouseleave", function () {
      hide(post);
    });
    link.addEventListener("focus", function () {
      show(post);
    });
    link.addEventListener("blur", function () {
      hide(post);
    });
  });

  document.querySelectorAll("a[data-stay]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
    });
  });

  var nav = document.querySelector(".contents");
  if (nav) {
    var links = Array.prototype.slice.call(nav.querySelectorAll("a"));
    var heads = links
      .map(function (link) {
        return document.querySelector(link.getAttribute("href"));
      })
      .filter(Boolean);

    function setActive(id) {
      links.forEach(function (link) {
        var on = link.getAttribute("href") === "#" + id;
        if (on) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    }

    if (heads.length && "IntersectionObserver" in window) {
      function pick() {
        var line = window.innerHeight * 0.32;
        var currentHead = null;
        heads.forEach(function (head) {
          if (head.getBoundingClientRect().top <= line) currentHead = head;
        });
        if (currentHead) setActive(currentHead.id);
        else {
          links.forEach(function (link) {
            link.removeAttribute("aria-current");
          });
        }
      }

      var observer = new IntersectionObserver(pick, {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0, 0.5, 1],
      });
      heads.forEach(function (head) {
        observer.observe(head);
      });
      links.forEach(function (link) {
        link.addEventListener("click", function () {
          window.requestAnimationFrame(pick);
        });
      });
      window.addEventListener("resize", pick);
      pick();
    }
  }
})();
