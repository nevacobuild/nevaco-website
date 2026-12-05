/* Cookie consent: the Meta Pixel loads only after the visitor accepts. */
(function () {
  var KEY = 'nv-consent';
  var PIXEL_ID = '1406368881107135';

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadPixel() {
    if (window.fbq) return;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
  }

  function closeBanner() {
    var b = document.getElementById('consentBanner');
    if (b) b.remove();
  }

  function choose(v) {
    var had = read();
    save(v);
    closeBanner();
    if (v === 'granted') loadPixel();
    else if (had === 'granted') location.reload(); // stop the Pixel that is already running
  }

  function showBanner() {
    if (document.getElementById('consentBanner')) return;
    var d = document.createElement('div');
    d.id = 'consentBanner';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Cookie choices');
    d.innerHTML =
      '<p>We use the Meta Pixel to measure our ads and show you relevant ads. ' +
      'It is optional and the site works the same without it. ' +
      '<a href="privacy.html">Privacy Policy</a></p>' +
      '<div class="consent-actions">' +
      '<button type="button" class="btn btn-outline" data-consent="denied">Decline</button>' +
      '<button type="button" class="btn btn-primary" data-consent="granted">Accept</button>' +
      '</div>';
    d.addEventListener('click', function (e) {
      var b = e.target.closest('[data-consent]');
      if (b) choose(b.getAttribute('data-consent'));
    });
    document.body.appendChild(d);
  }

  function addFooterLink() {
    var host = document.querySelector('.footer-bottom span');
    if (!host || document.getElementById('cookieChoices')) return;
    var a = document.createElement('a');
    a.href = '#'; a.id = 'cookieChoices'; a.textContent = 'Cookie choices';
    a.addEventListener('click', function (e) { e.preventDefault(); showBanner(); });
    host.appendChild(document.createTextNode(' · '));
    host.appendChild(a);
  }

  function init() {
    addFooterLink();
    var v = read();
    if (v === 'granted') loadPixel();
    else if (v !== 'denied') showBanner();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
