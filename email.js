// Builds the contact email links in the browser so spam bots reading the page source can't copy the address.
document.querySelectorAll('a.em').forEach(function (a) {
  var rev = function (s) { return s.split('').reverse().join(''); };
  var addr = rev(a.dataset.u) + '\u0040' + rev(a.dataset.d);
  a.href = 'mailto:' + addr + (a.dataset.s ? '?subject=' + encodeURIComponent(a.dataset.s) : '');
  if (!a.dataset.label) a.textContent = addr;
});
