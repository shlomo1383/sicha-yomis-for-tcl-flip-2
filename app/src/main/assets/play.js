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
      card.style.cssText += ';position:fixed!important;top:0!important;bottom:auto!important;left:0!important;right:0!important;margin:0!important;z-index:99999;zoom:0.75';
    }
    document.body.style.paddingTop = card ? card.getBoundingClientRect().height + 'px' : '';
  }, 700);
})();