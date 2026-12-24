(function () {
  'use strict';
  var RING_ON = '0 0 0 2px var(--color-paper), 0 0 0 3.5px var(--color-text)';
  var RING_OFF = 'inset 0 0 0 1px rgba(0,0,0,0.3)';
  var LABELS = { silver: 'Stainless / Silver', white: 'White', black: 'Black' };
  var MODAL_LABELS = { 1: 'Aqua Bronze', 2: 'Aqua Silver', 3: 'Aqua Gold', 4: 'Aqua Platinum', 5: 'Aqua Under the Sink', 6: 'Spare Filter Cartridges' };
  var INFO = { terms: 'Terms & Conditions', policy: 'Shipping, Delivery & Returns Policy', faq: 'FAQ', feedback: 'Feedback' };
  var WEB3FORMS_KEY = 'e91777cc-c36a-455e-b65f-a9fc72dff085';
  var lastFocus = null;

  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function pickColour(p, c) {
    $all('[data-swatch="' + p + '"]').forEach(function (b) {
      var on = b.getAttribute('data-c') === c;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.style.boxShadow = on ? RING_ON : RING_OFF;
    });
    $all('.slot[data-p="' + p + '"]').forEach(function (s) { s.hidden = s.getAttribute('data-c') !== c; });
    var l = document.querySelector('[data-label="' + p + '"]');
    if (l) l.textContent = LABELS[c];
  }

  function openModal(n) {
    lastFocus = document.activeElement;
    var wrap = document.getElementById('product-modal');
    $all('[data-modal]', wrap).forEach(function (m) { m.hidden = m.getAttribute('data-modal') !== String(n); });
    document.getElementById('product-dialog').setAttribute('aria-label', MODAL_LABELS[n] || '');
    wrap.hidden = false;
    var close = wrap.querySelector('[data-close]'); if (close) close.focus();
  }
  function openInfo(key) {
    lastFocus = document.activeElement;
    var wrap = document.getElementById('info-modal');
    $all('[data-info]', wrap).forEach(function (m) { m.hidden = m.getAttribute('data-info') !== key; });
    document.getElementById('info-dialog').setAttribute('aria-label', INFO[key] || '');
    if (key === 'feedback') resetFeedback();
    wrap.hidden = false;
    var close = wrap.querySelector('[data-close]'); if (close) close.focus();
  }
  function closeAll() {
    var a = document.getElementById('product-modal'), b = document.getElementById('info-modal');
    var was = !a.hidden || !b.hidden;
    a.hidden = true; b.hidden = true;
    if (was && lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function resetFeedback() {
    document.getElementById('fb-sent').hidden = true;
    document.getElementById('fb-open').hidden = false;
    document.getElementById('fb-error').hidden = true;
    document.getElementById('fb-btn').textContent = 'Send feedback';
    sending = false;
  }
  var sending = false;
  function sendFeedback(form) {
    if (sending) return;
    sending = true;
    var btn = document.getElementById('fb-btn');
    btn.textContent = 'Sending…';
    document.getElementById('fb-error').hidden = true;
    var fd = new FormData(form);
    fd.append('access_key', WEB3FORMS_KEY);
    fd.append('subject', 'New feedback from the Astar Aqua website');
    fd.append('from_name', 'Astar Aqua website');
    fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { Accept: 'application/json' }, body: fd })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        sending = false; btn.textContent = 'Send feedback';
        if (j && j.success) { form.reset(); document.getElementById('fb-open').hidden = true; document.getElementById('fb-sent').hidden = false; }
        else document.getElementById('fb-error').hidden = false;
      })
      .catch(function () { sending = false; btn.textContent = 'Send feedback'; document.getElementById('fb-error').hidden = false; });
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-swatch],[data-open-modal],[data-open-info],[data-close],[data-overlay]') : null;
    if (!t) return;
    if (t.hasAttribute('data-swatch')) return pickColour(t.getAttribute('data-swatch'), t.getAttribute('data-c'));
    if (t.hasAttribute('data-open-modal')) return openModal(t.getAttribute('data-open-modal'));
    if (t.hasAttribute('data-open-info')) return openInfo(t.getAttribute('data-open-info'));
    if (t.hasAttribute('data-close')) return closeAll();
    if (t.hasAttribute('data-overlay') && e.target === t) return closeAll();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });
  document.addEventListener('submit', function (e) {
    if (e.target && e.target.id === 'feedback-form') { e.preventDefault(); sendFeedback(e.target); }
  });
})();
