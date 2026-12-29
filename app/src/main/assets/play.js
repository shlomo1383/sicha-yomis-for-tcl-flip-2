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
