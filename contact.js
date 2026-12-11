(function () {
  var nodes = document.querySelectorAll('.js-contact-email');
  for (var i = 0; i < nodes.length; i++) {
    var el = nodes[i];
    var u = el.getAttribute('data-u');
    var d = el.getAttribute('data-d');
    var t = el.getAttribute('data-t');
    if (!u || !d || !t) continue;
    var addr = u + String.fromCharCode(64) + d + '.' + t;
    var link = document.createElement('a');
    link.href = 'mai' + 'lto:' + addr;
    link.textContent = addr;
    el.textContent = '';
    el.appendChild(link);
  }
})();
