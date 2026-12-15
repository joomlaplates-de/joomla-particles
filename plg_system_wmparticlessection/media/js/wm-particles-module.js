(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  // Upper bound for containers enhanced on one page, so that markup from
  // untrusted content cannot start an unlimited number of animations.
  var MAX_INSTANCES = 30;

  function readConfig() {
    var node = document.getElementById('wm-particles-plugin-config');
    if (!node) return null;
    try { return JSON.parse(node.textContent || 'null'); } catch (_) { return null; }
  }

  function isColor(value) {
    return typeof value === 'string' && /^(#[0-9a-fA-F]{6}|transparent)$/.test(value);
  }

  // Prepare a container that carries the public class wml-particles.
  // Only DOM APIs are used (classList, style.setProperty, createElement);
  // no HTML string is ever built or parsed here.
  function prepare(root, index, cfg) {
    var bg = isColor(cfg.background) ? cfg.background : 'transparent';
    root.classList.add('wm-particles-module');
    root.style.setProperty('--wm-particles-height', '320px');
    root.style.setProperty('--wm-particles-bg', bg);
    root.style.setProperty('--wm-particles-z', '0');
    root.style.setProperty('background', bg);
    root.setAttribute('data-wm-particles', 'wml-particles-plugin-' + index);
    var wrap = document.createElement('div');
    wrap.className = 'wm-particles-canvas';
    wrap.setAttribute('aria-hidden', 'true');
    root.insertBefore(wrap, root.firstChild);
  }

  function initOne(root, cfg) {
    if (root.dataset.wmParticlesReady === '1') return;
    root.dataset.wmParticlesReady = '1';
    var wrap = root.querySelector(':scope > .wm-particles-canvas');
    if (!cfg || !wrap) return;
    if (cfg.reduceMotion && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('wm-particles-respect-motion'); return;
    }

    var canvas = document.createElement('canvas');
    canvas.className = 'wm-particles-engine';
    canvas.setAttribute('aria-hidden', 'true');
    wrap.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    if (!ctx) { root.classList.add('wm-particles-no-motion'); return; }

    // Use square ends and align stroke centers to the physical-pixel grid.
    // This reduces softness on thicker lines; diagonal antialiasing is still
    // handled by the browser's Canvas renderer.
    ctx.lineCap = 'butt';
    ctx.lineJoin = 'miter';

    function pixelSnap(value) {
      var physicalWidth = Math.max(1, Math.round(lineWidth * dpr));
      var offset = physicalWidth % 2 ? 0.5 : 0;
      return (Math.round(value * dpr - offset) + offset) / dpr;
    }

    function strokeLine(x1, y1, x2, y2, alpha) {
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      ctx.moveTo(pixelSnap(x1), pixelSnap(y1));
      ctx.lineTo(pixelSnap(x2), pixelSnap(y2));
      ctx.stroke();
    }

    var particles = [];
    var width = 1, height = 1, dpr = 1, raf = 0, dragging = null, pointer = { x: -9999, y: -9999, down: false };
    var mobile = window.matchMedia && window.matchMedia('(max-width: 767px)').matches;
    var count = mobile ? cfg.mobileCount : cfg.count;
    var maxRadius = Math.max(1, Number(cfg.size) || 4);
    var speed = Math.max(0, Number(cfg.speed) || 0);
    var distance = Math.max(20, Number(cfg.distance) || 140);
    var particleColor = (typeof cfg.particleColor === 'string' && cfg.particleColor.trim()) ? cfg.particleColor.trim() : '#1aa4e0';
    var lineColor = (typeof cfg.lineColor === 'string' && cfg.lineColor.trim()) ? cfg.lineColor.trim() : particleColor;
    var lineOpacity = Math.max(0, Math.min(1, Number(cfg.lineOpacity) || 0));
    var lineWidth = Math.max(0.25, Math.min(10, Number(cfg.lineWidth) || 1));
    var clickPush = cfg.clickPush === true || cfg.clickPush === 1 || cfg.clickPush === '1';
    var interaction = cfg.interaction || 'drag';
    var displayMode = cfg.displayMode === 'winter' ? 'winter' : 'standard';
    var wasDragged = false;

    function resize() {
      var rect = wrap.getBoundingClientRect();
      width = Math.max(1, rect.width); height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      canvas.style.width = '100%'; canvas.style.height = '100%';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!particles.length) seed();
      else particles.forEach(function (p) { p.x = Math.min(width, p.x); p.y = Math.min(height, p.y); });
    }
    function seed() {
      particles = [];
      for (var i = 0; i < count; i++) {
        var angle = Math.random() * Math.PI * 2;
        var velocity = speed * (0.25 + Math.random() * 0.75) * 0.45;
        particles.push({ x: Math.random() * width, y: Math.random() * height, vx: Math.cos(angle) * velocity, vy: Math.sin(angle) * velocity, r: 1 + Math.random() * Math.max(1, maxRadius - 1), phase: Math.random() * Math.PI * 2, drift: (Math.random() - 0.5) * 0.6 });
      }
    }
    function pointFromEvent(ev) {
      var rect = canvas.getBoundingClientRect();
      return { x: (ev.clientX - rect.left) * width / Math.max(1, rect.width), y: (ev.clientY - rect.top) * height / Math.max(1, rect.height) };
    }
    function onDown(ev) {
      if (ev.pointerType === 'touch' || ev.button !== 0) return;
      var pt = pointFromEvent(ev);
      pointer.x = pt.x; pointer.y = pt.y;
      pointer.down = true;
      wasDragged = false;

      // Grab interaction is activated by holding the primary mouse button
      // anywhere in the particle area. Drag/both can additionally move a particle.
      if (interaction === 'drag' || interaction === 'both') {
        var nearest = null, best = Infinity;
        particles.forEach(function (p) {
          var dx = p.x - pt.x, dy = p.y - pt.y, d2 = dx * dx + dy * dy;
          var hit = Math.max(24, p.r + 16);
          if (d2 <= hit * hit && d2 < best) { nearest = p; best = d2; }
        });
        if (nearest) { dragging = nearest; ev.preventDefault(); }
      }
      if (canvas.setPointerCapture) { try { canvas.setPointerCapture(ev.pointerId); } catch (_) {} }
    }
    function onMove(ev) {
      var pt = pointFromEvent(ev); pointer.x = pt.x; pointer.y = pt.y;
      if (pointer.down && dragging) {
        if (Math.abs(pt.x - dragging.x) > 2 || Math.abs(pt.y - dragging.y) > 2) wasDragged = true;
        dragging.x = pt.x; dragging.y = pt.y; dragging.vx = 0; dragging.vy = 0;
      }
    }
    function onUp() { pointer.down = false; dragging = null; }
    function draw() {
      ctx.clearRect(0, 0, width, height);
      if (displayMode === 'winter') {
        // Winter mode: softly falling snowflakes. Existing count, mobile count,
        // size, speed, color, background and reduced-motion settings are reused.
        particles.forEach(function (p) {
          // Speed 0 is a true still image: no falling, sway or pointer force.
          // The 0–10 range is deliberately gradual; values above 10 remain available.
          if (speed > 0) {
            var sizeFactor = 0.65 + (p.r / Math.max(1, maxRadius)) * 0.7;
            var fallStep = speed * 0.08 * sizeFactor;
            p.phase += speed * 0.003;
            p.y += fallStep;
            p.x += (Math.sin(p.phase) * 0.22 + p.drift * 0.35) * speed * 0.12;
          }
          if (speed > 0 && pointer.down && interaction !== 'none') {
            var dx = p.x - pointer.x, dy = p.y - pointer.y;
            var d2 = dx * dx + dy * dy;
            if (d2 < 110 * 110 && d2 > 1) {
              var force = (1 - Math.sqrt(d2) / 110) * (interaction === 'grab' ? 1.1 : 1.8);
              p.x += dx / Math.sqrt(d2) * force * 3;
              p.y += dy / Math.sqrt(d2) * force * 2;
            }
          }
          if (p.y > height + 12) { p.y = -12; p.x = Math.random() * width; }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          var glyphSize = Math.max(8, p.r * 4.2);
          ctx.globalAlpha = 0.48 + Math.min(0.45, p.r / Math.max(1, maxRadius) * 0.45);
          ctx.fillStyle = particleColor;
          ctx.font = glyphSize + 'px Arial, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('❄', p.x, p.y);
        });
        ctx.globalAlpha = 1;
        raf = window.requestAnimationFrame(draw);
        return;
      }
      particles.forEach(function (p) {
        if (p !== dragging) { p.x += p.vx; p.y += p.vy; }
        if (p.x < p.r || p.x > width - p.r) p.vx *= -1;
        if (p.y < p.r || p.y > height - p.r) p.vy *= -1;
        p.x = Math.max(p.r, Math.min(width - p.r, p.x)); p.y = Math.max(p.r, Math.min(height - p.r, p.y));
      });
      for (var i = 0; i < particles.length; i++) {
        var a = particles[i];
        for (var j = i + 1; j < particles.length; j++) {
          var b = particles[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < distance) { strokeLine(a.x, a.y, b.x, b.y, lineOpacity); }
        }
        if ((interaction === 'grab' || interaction === 'both') && pointer.down && pointer.x >= 0) {
          var mx = a.x - pointer.x, my = a.y - pointer.y, md = Math.sqrt(mx * mx + my * my), grabDist = distance * 1.5;
          if (md < grabDist) { strokeLine(a.x, a.y, pointer.x, pointer.y, lineOpacity); }
        }
      }
      ctx.globalAlpha = 1;
      particles.forEach(function (p) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fillStyle = particleColor; ctx.globalAlpha = 0.55 + (p.r / maxRadius) * 0.45; ctx.fill(); });
      ctx.globalAlpha = 1;
      raf = window.requestAnimationFrame(draw);
    }
    root.addEventListener('click', function (ev) {
      if (ev.target.closest && ev.target.closest('a,button,input,textarea,select,option,label,[role="button"],[contenteditable="true"]')) return;
      if (!clickPush || wasDragged) { wasDragged = false; return; }
      var pt = pointFromEvent(ev);
      // Add a small cluster at the exact click location.
      for (var n = 0; n < 4; n++) {
        var angle = Math.random() * Math.PI * 2;
        var velocity = Math.max(0.2, speed * (0.25 + Math.random() * 0.75) * 0.45);
        particles.push({ x: pt.x, y: pt.y, vx: Math.cos(angle) * velocity, vy: Math.sin(angle) * velocity, r: 1 + Math.random() * Math.max(1, maxRadius - 1), phase: Math.random() * Math.PI * 2, drift: (Math.random() - 0.5) * 0.6 });
      }
      // Keep long-running pages bounded if users click repeatedly.
      var maxCount = Math.max(count + 40, count * 2);
      if (particles.length > maxCount) particles.splice(0, particles.length - maxCount);
    });
    root.addEventListener('pointerdown', function (ev) {
      if (ev.target.closest && ev.target.closest('a,button,input,textarea,select,option,label,[role="button"],[contenteditable="true"]')) return;
      onDown(ev);
    });
    root.addEventListener('pointermove', onMove);
    window.addEventListener('pointermove', function (ev) {
      if (!pointer.down) return;
      var pt = pointFromEvent(ev); pointer.x = pt.x; pointer.y = pt.y;
      if (dragging) { dragging.x = pt.x; dragging.y = pt.y; dragging.vx = 0; dragging.vy = 0; }
    }, { passive: true });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    root.addEventListener('lostpointercapture', onUp);
    root.addEventListener('pointerleave', function () { if (!pointer.down) { pointer.x = -9999; pointer.y = -9999; } });
    if (window.ResizeObserver) new ResizeObserver(resize).observe(wrap); else window.addEventListener('resize', resize);
    resize(); draw();
  }

  ready(function () {
    var cfg = readConfig();
    if (!cfg) return;
    var index = 0;
    document.querySelectorAll('.wml-particles').forEach(function (root) {
      // Skip containers already handled (e.g. the standalone module with the same class).
      if (index >= MAX_INSTANCES || root.hasAttribute('data-wm-particles')) return;
      index++;
      prepare(root, index, cfg);
      initOne(root, cfg);
    });
  });
})();
