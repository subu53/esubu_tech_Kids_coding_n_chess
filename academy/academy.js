/* Esubu Tech Academy pages: mobile menu. */
(function () {
  var btn = document.getElementById('hd-menu'), nav = document.getElementById('hd-nav');
  if (!btn || !nav) return;
  function set(o) { nav.classList.toggle('open', o); btn.setAttribute('aria-expanded', o ? 'true' : 'false'); }
  btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); } });
  document.querySelectorAll('a[href*="wa.me"]').forEach(function (a) {
    a.addEventListener('click', function () { try { gtag('event', 'whatsapp_click', { where: a.dataset.wa || 'link', page: location.pathname }); } catch (x) {} });
  });
})();
