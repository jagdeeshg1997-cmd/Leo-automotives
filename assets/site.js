
/* Leo loader: hides itself once the page has loaded.
   Call LeoLoader.hide() yourself (e.g. after app data loads) if you
   set data-manual on the .leo-loader element. */
(function () {
  var el = document.getElementById('leo-loader');
  if (!el) return;
  var shownAt = performance.now();
  var MIN_MS = parseInt(el.getAttribute('data-min-ms') || '2600', 10); // let one full write finish
  function hide() {
    var wait = Math.max(0, MIN_MS - (performance.now() - shownAt));
    setTimeout(function () {
      el.classList.add('is-done');
      try { sessionStorage.setItem('leoSeen', '1'); } catch (x) {}
      el.addEventListener('transitionend', function () { el.remove(); }, { once: true });
    }, wait);
  }
  function show() { if (!document.body.contains(el)) document.body.prepend(el);
    shownAt = performance.now(); el.classList.remove('is-done'); }
  window.LeoLoader = { hide: hide, show: show };
  if (!el.hasAttribute('data-manual')) {
    if (document.readyState === 'complete') hide();
    else window.addEventListener('load', hide, { once: true });
  }
})();

/* Site behaviour */
{
  const top = document.getElementById('top'), menu = document.getElementById('menu');
  if (menu) menu.addEventListener('click', () => {
    const open = top.classList.toggle('open');
    menu.setAttribute('aria-expanded', open);
    menu.textContent = open ? 'Close' : 'Menu';
  });
  document.addEventListener('click', ev => {
    if (top && top.classList.contains('open') && !top.contains(ev.target)) {
      top.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.textContent = 'Menu';
    }
  });
  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape' && top && top.classList.contains('open')) {
      top.classList.remove('open'); menu.setAttribute('aria-expanded', 'false');
      menu.textContent = 'Menu'; menu.focus();
    }
  });
  // Discourage saving photos: no right-click menu, drag or long-press on images
  const isPhoto = t => t && (t.tagName === 'IMG' || (t.closest && t.closest('.pmain,.master,.shot,.pic,.pthumbs,.clients')));
  document.addEventListener('contextmenu', ev => { if (isPhoto(ev.target)) ev.preventDefault(); });
  document.addEventListener('dragstart', ev => { if (isPhoto(ev.target)) ev.preventDefault(); });
  document.addEventListener('keydown', ev => {
    const k = (ev.key || '').toLowerCase();
    if ((ev.ctrlKey || ev.metaKey) && (k === 's' || k === 'u')) ev.preventDefault();
  });
  for (const b of document.querySelectorAll('.pthumbs button')) b.addEventListener('click', () => {
    const fig = b.closest('.prod'), img = fig.querySelector('.pmain img');
    img.src = b.dataset.src; img.alt = b.dataset.alt;
    for (const o of fig.querySelectorAll('.pthumbs button')) o.setAttribute('aria-pressed', o === b);
  });
  for (const y of document.querySelectorAll('.yr')) y.textContent = new Date().getFullYear();

  const f = document.getElementById('eq');
  if (f) f.addEventListener('submit', ev => {
    ev.preventDefault();
    const $ = id => document.getElementById(id);
    const checks = [
      ['f-name', 'e-name', v => v.trim() ? '' : 'Please enter your name.'],
      ['f-phone', 'e-phone', v => /^[+\d][\d\s-]{7,}$/.test(v.trim()) ? '' : 'Please enter a phone number we can call.'],
      ['f-email', 'e-email', v => !v || /^\S+@\S+\.\S+$/.test(v) ? '' : 'Please check the email address.'],
    ];
    let first = null;
    for (const [i, e, test] of checks) {
      const msg = test($(i).value);
      $(e).textContent = msg;
      $(i).setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (msg && !first) first = $(i);
    }
    if (first) { first.focus(); return; }
    const file = $('f-file').files[0];
    const body = [
      'Name: ' + $('f-name').value, 'Company: ' + $('f-company').value,
      'Phone: ' + $('f-phone').value, 'Email: ' + $('f-email').value,
      'Part and quantity: ' + $('f-part').value, '', $('f-msg').value,
      file ? '\n(Drawing to attach: ' + file.name + ')' : ''
    ].join('\n');
    const href = 'mailto:leoautomotives@gmail.com?subject=' + encodeURIComponent('Enquiry from ' + $('f-name').value) + '&body=' + encodeURIComponent(body);
    const ok = $('ok');
    ok.textContent = 'Thank you. Your email app should open with your enquiry ready to send' + (file ? '; please attach ' + file.name + ' before sending.' : '.') + ' If it does not, email leoautomotives@gmail.com or call +91 99441 16666.';
    ok.classList.add('show');
    try { window.location.href = href; } catch (x) {}
  });
}
