(function () {
  if (window.flipPin) return;
  window.flipPin = setInterval(function () {
    var t = Array.prototype.find.call(document.querySelectorAll('body *'), function (e) {
      return !e.children.length && e.textContent.trim() === '0:00' || e.dataset.flip;
    });
    var card = document.querySelector('[data-flip]');
    if (!card && t) {
      card = t;
      while (card.parentElement && card.querySelectorAll('svg').length < 3) card = card.parentElement;
      if (card === document.body) return;
      card.dataset.flip = '1';
      card.style.cssText += ';position:fixed!important;top:0!important;bottom:auto!important;left:0!important;right:0!important;margin:0!important;padding:4px 10px 6px!important;background:#fff!important;border-radius:0 0 18px 18px!important;box-shadow:0 2px 10px rgba(29,42,109,.18)!important;z-index:99999;zoom:0.7';
    }
    document.body.style.paddingTop = card ? Math.round(card.offsetHeight * 0.7) + 'px' : '';
  }, 250);
})();