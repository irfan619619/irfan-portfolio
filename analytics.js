/* Irfan Digi: optional GA4 measurement. Tags load only after opt-in. */
(function () {
  'use strict';
  var id = 'G-F93GDDXC9H';
  var key = 'irfandigi.analyticsConsent.v1';
  var choice = null;
  var loaded = false;
  var banner;
  var footerButton;
  var disableKey = 'ga-disable-' + id;
  function preference() {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }
  function save(value) {
    try { localStorage.setItem(key, value); return true; } catch (_) { return false; }
  }
  function safeUrl(value) {
    try { var u = new URL(value); return u.origin + u.pathname; } catch (_) { return ''; }
  }
  function enable() {
    if (loaded) return;
    loaded = true;
    window[disableKey] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: safeUrl(window.location.href),
      page_referrer: safeUrl(document.referrer)
    });
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(tag);
  }
  function clearAnalyticsCookies() {
    document.cookie.split(';').forEach(function (entry) {
      var name = entry.trim().split('=')[0];
      if (name === '_ga' || name.indexOf('_ga_') === 0) {
        var expired = name + '=; Max-Age=0; Path=/; SameSite=Lax';
        document.cookie = expired;
        document.cookie = expired + '; Domain=' + window.location.hostname;
        document.cookie = expired + '; Domain=.' + window.location.hostname;
      }
    });
  }
  function disable() {
    window[disableKey] = true;
    if (loaded && typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
    }
    clearAnalyticsCookies();
  }
  function closeBanner() {
    if (banner) banner.hidden = true;
    if (footerButton) footerButton.setAttribute('aria-expanded', 'false');
  }
  function setChoice(value, fromStorage) {
    choice = value;
    var persisted = fromStorage || save(value);
    closeBanner();
    if (value === 'accepted') { enable(); }
    else {
      disable();
      // Unload any already loaded measurement code once a withdrawal is saved.
      if (loaded && persisted) window.location.reload();
    }
  }
  function init() {
    choice = preference();
    if (choice !== 'accepted' && choice !== 'declined') choice = null;
    window[disableKey] = choice !== 'accepted';
    if (choice === 'accepted') enable();
    else clearAnalyticsCookies();

    banner = document.createElement('section');
    banner.className = 'analytics-consent';
    banner.id = 'analytics-privacy-panel';
    banner.setAttribute('aria-label', 'Analytics privacy choices');
    banner.hidden = true;
    banner.innerHTML =
      '<h2 id="analytics-choice-title">Analytics preferences</h2>' +
      '<p>With your permission, Irfan Digi uses Google Analytics to understand page visits and engagement. Optional analytics cookies and usage data are not enabled until you accept. Advertising measurement and personalization are off. You can change your choice any time in the footer.</p>' +
      '<p class="analytics-privacy-note">Learn about <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google’s use of data</a>. Your contact form works either way.</p>' +
      '<div class="analytics-actions"><button type="button" data-choice="declined">Reject analytics</button><button type="button" data-choice="accepted">Accept analytics</button></div>';
    banner.querySelectorAll('[data-choice]').forEach(function (button) {
      button.addEventListener('click', function () {
        setChoice(button.getAttribute('data-choice'), false);
        footerButton.focus({preventScroll:true});
      });
    });
    document.body.appendChild(banner);
    footerButton = document.createElement('button');
    footerButton.className = 'analytics-settings';
    footerButton.type = 'button';
    footerButton.textContent = 'Analytics privacy choices';
    footerButton.setAttribute('aria-controls', banner.id);
    footerButton.setAttribute('aria-expanded', 'false');
    footerButton.addEventListener('click', function () {
      banner.hidden = !banner.hidden;
      footerButton.setAttribute('aria-expanded', String(!banner.hidden));
      if (!banner.hidden) banner.querySelector('button').focus({preventScroll:true});
    });
    var footer = document.querySelector('footer .copy') || document.querySelector('footer') || document.body;
    footer.appendChild(footerButton);
    if (choice === null) {
      banner.hidden = false;
      footerButton.setAttribute('aria-expanded', 'true');
    }
    window.addEventListener('storage', function (event) {
      if (event.key === key && (event.newValue === 'accepted' || event.newValue === 'declined')) {
        setChoice(event.newValue, true);
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
