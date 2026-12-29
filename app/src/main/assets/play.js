(function () {
  if (document.getElementById('flipplay')) return;
  var b = document.createElement('button');
  b.id = 'flipplay';
  b.textContent = '\u25B6 \u05e0\u05d2\u05df';
  b.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:99999;padding:8px 14px;border:0;border-radius:20px;background:#1d2a6d;color:#fff;font-size:16px';
  b.onclick = function () {
    var a = document.querySelector('audio');
    if (a && a.currentTime > 0) { a.paused ? a.play() : a.pause(); return; }
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n, after = false;
    while ((n = w.nextNode())) {
      if (after && n.textContent.trim().length > 10) break;
      if (n.textContent.indexOf('\u05de\u05d5\u05d2\u05d4') >= 0) after = true;
    }
    if (!n) return;
    var el = n.parentElement;
    el.scrollIntoView({ block: 'center' });
    var r = document.createRange(); r.selectNodeContents(n);
    var s = getSelection(); s.removeAllRanges(); s.addRange(r);
    ['pointerup', 'mouseup', 'touchend'].forEach(function (t) { el.dispatchEvent(new Event(t, { bubbles: true })); });
    setTimeout(function () {
      var hit = Array.prototype.filter.call(document.querySelectorAll('body *'), function (e) {
        return e.textContent.indexOf('\u05e0\u05d2\u05df \u05de\u05db\u05d0\u05df') >= 0;
      }).pop();
      if (hit) (hit.closest('button') || hit).click();
    }, 700);
  };
  document.body.appendChild(b);
})();