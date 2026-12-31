(function () {
  if (window.flipPin) return;
  window.flipPin = setInterval(function () {
    var all = Array.from(document.querySelectorAll('body *'));
    var card = document.querySelector('[data-flip]');
    if (!card) {
      card = all.find(function (e) { return !e.children.length && e.textContent.trim() === '0:00'; });
      while (card && card.parentElement && card.querySelectorAll('svg').length < 3) card = card.parentElement;
      if (!card || card === document.body) return;
      card.dataset.flip = '1';
    }
    var toc = all.filter(function (e) { return e.textContent.trim() === '\u05ea\u05d5\u05db\u05df \u05d4\u05e9\u05d9\u05d7\u05d4'; })[0];
    if (!toc) return;
    toc = toc.closest('button') || toc;
    card.style.cssText += ';position:absolute!important;bottom:auto!important;right:auto!important;margin:0!important;z-index:5;transform:scale(.8);transform-origin:top left;padding:4px 10px 6px!important;background:#fff!important;border-radius:18px!important;box-shadow:0 2px 10px rgba(29,42,109,.18)!important';
    card.style.setProperty('width', (innerWidth - 16) / 0.8 + 'px', 'important');
    var space = Math.round(card.offsetHeight * 0.8) + 12;
    toc.style.setProperty('margin-top', space + 'px', 'important');
    var base = (card.offsetParent || document.body).getBoundingClientRect();
    card.style.setProperty('top', (toc.getBoundingClientRect().top - base.top - space + 4) + 'px', 'important');
    card.style.setProperty('left', (8 - base.left) + 'px', 'important');
  }, 100);
})();
(function () {
  if (window.flipSave) return;
  window.flipSave = true;
  var play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    var a = this;
    if (!a.flipHooked) {
      a.flipHooked = true;
      var key = function () { return 'flip:' + location.pathname + ':' + Math.round(a.duration); };
      var restore = function () {
        var t = +localStorage.getItem(key());
        if (t > 2 && a.currentTime < 2) a.currentTime = t;
        a.flipReady = true;
      };
      if (a.readyState >= 1) restore(); else a.addEventListener('loadedmetadata', restore, { once: true });
      a.addEventListener('timeupdate', function () { if (a.flipReady && a.currentTime > 2) localStorage.setItem(key(), a.currentTime); });
      a.addEventListener('ended', function () { localStorage.removeItem(key()); });
    }
    return play.apply(a, arguments);
  };
})();

(function () {
  if (window.flipFollow) return;
  window.flipFollow = true;
  var audio, touched = 0, before = new Set(), current;
  var play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { audio = this; return play.apply(this, arguments); };
  function following() { return audio && !audio.paused && Date.now() - touched > 5000; }
  var center = Element.prototype.scrollIntoView;
  [[window, 'scroll'], [window, 'scrollTo'], [window, 'scrollBy'], [Element.prototype, 'scroll'], [Element.prototype, 'scrollTo'], [Element.prototype, 'scrollBy'], [Element.prototype, 'scrollIntoView']].forEach(function (p) {
    var old = p[0][p[1]];
    p[0][p[1]] = function () { if (!following()) return old.apply(this, arguments); };
  });
  ['touchstart', 'touchmove', 'wheel', 'keydown'].forEach(function (n) {
    addEventListener(n, function () { touched = Date.now(); }, { capture: true, passive: true });
  });
  function yellow(e) {
    var c = getComputedStyle(e).backgroundColor.match(/[\d.]+/g);
    if (!c || (c.length > 3 && +c[3] === 0)) return false;
    return +c[0] > 200 && +c[1] > 170 && c[0] - c[2] > 25;
  }
  setInterval(function () {
    if (!audio || audio.paused) { before = new Set(); return; }
    var now = Array.from(document.querySelectorAll('body *')).filter(function (e) {
      return /[\u0590-\u05ff]/.test(e.textContent) && e.textContent.length < 600 && yellow(e);
    });
    var fresh = now.filter(function (e) { return !before.has(e); });
    before = new Set(now);
    if (fresh.length) current = fresh[fresh.length - 1];
    if (!following() || !current || !current.isConnected || !yellow(current)) return;
    var r = current.getBoundingClientRect();
    if (Math.abs((r.top + r.bottom) / 2 - innerHeight / 2) > 40) center.call(current, { block: 'center', behavior: 'smooth' });
  }, 300);
})();
(function () {
  if (window.flipNoHover) return;
  window.flipNoHover = true;
  ['mouseover', 'mouseenter', 'pointerover', 'pointerenter'].forEach(function (n) {
    addEventListener(n, function (e) { e.stopImmediatePropagation(); }, true);
  });
  function strip(rules, hover) {
    Array.from(rules).forEach(function (r) {
      var h = hover || (r.selectorText || '').indexOf(':hover') >= 0;
      if (h && r.style) { r.style.removeProperty('background'); r.style.removeProperty('background-color'); }
      if (r.cssRules) strip(r.cssRules, h);
    });
  }
  setInterval(function () {
    Array.from(document.styleSheets).forEach(function (s) { try { strip(s.cssRules, false); } catch (e) {} });
  }, 1000);
})();