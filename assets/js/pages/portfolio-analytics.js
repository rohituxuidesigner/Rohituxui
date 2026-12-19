/* Portfolio analytics — basic opt-in, no Google requests before permission. */
(() => {
  'use strict';
  const id = 'G-95EDFT32DM';
  const key = 'rohit-portfolio-analytics-v1';
  if (location.hostname !== 'rohituxui.vercel.app' || window.__rohitAnalyticsConsent) return;
  window.__rohitAnalyticsConsent = true;
  let choice = null, loaded = false;
  try { choice = localStorage.getItem(key); } catch (_) {}
  const remember = value => { choice = value; try { localStorage.setItem(key, value); } catch (_) {} };
  window['ga-disable-' + id] = choice !== 'allow';
  function start() {
    if (loaded || choice !== 'allow') return;
    loaded = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    const gtag = window.gtag;
    gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('js', new Date());
    let referrer = '';
    try { if (document.referrer) { const u = new URL(document.referrer); referrer = u.origin === location.origin ? u.origin + u.pathname : u.origin + '/'; } } catch (_) {}
    gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false, page_location: location.origin + location.pathname, page_referrer: referrer, page_title: document.title });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(tag);
  }
  function clearAnalyticsCookies() {
    document.cookie.split(';').map(s => s.trim().split('=')[0]).filter(n => /^_ga(?:_|$)|^_gid$|^_gat(?:_|$)/.test(n)).forEach(n => {
      document.cookie = n + '=; Max-Age=0; path=/; SameSite=Lax; Secure';
      document.cookie = n + '=; Max-Age=0; path=/; domain=' + location.hostname + '; SameSite=Lax; Secure';
    });
  }
  function mount() {
    const style = document.createElement('style');
    style.textContent = `#rohit-privacy-consent{position:fixed;bottom:18px;left:18px;z-index:2147483000;font:14px/1.5 Arial,sans-serif;color:#1b1b1b;box-sizing:border-box}#rohit-privacy-consent *{box-sizing:border-box}#rohit-privacy-consent .rpc-panel{width:min(360px,calc(100vw - 36px));background:#fff;border:1px solid #e3e3e3;border-radius:14px;padding:16px;box-shadow:0 8px 32px #0002}#rohit-privacy-consent .rpc-title{font-size:16px;font-weight:700;margin:0 0 7px;color:#161616}#rohit-privacy-consent .rpc-copy{font:14px/1.5 Arial,sans-serif;color:#454545;margin:0 0 12px}#rohit-privacy-consent a{color:#a00624;text-decoration:underline;text-underline-offset:2px}#rohit-privacy-consent .rpc-actions{display:flex;gap:8px;flex-wrap:wrap}#rohit-privacy-consent button{font:700 13px/1.3 Arial,sans-serif;cursor:pointer;padding:10px 12px;border:1px solid #c90b2d;border-radius:20px;background:#fff;color:#a00624;min-height:40px;flex:1}#rohit-privacy-consent button.rpc-setting{min-height:32px;padding:6px 10px;border-color:#ddd;background:#fff;color:#303030;font-size:11px;box-shadow:0 2px 8px #0001}#rohit-privacy-consent button:focus-visible,#rohit-privacy-consent a:focus-visible{outline:3px solid #bc052b;outline-offset:3px}#rohit-privacy-consent [hidden]{display:none!important}@media(max-width:480px){#rohit-privacy-consent{bottom:12px;left:12px}#rohit-privacy-consent .rpc-panel{width:min(360px,calc(100vw - 24px))}}`;
    document.head.appendChild(style);
    const root = document.createElement('aside');
    root.id = 'rohit-privacy-consent';
    root.setAttribute('aria-label', 'Analytics privacy preferences');
    root.innerHTML = '<section id="rpc-panel" class="rpc-panel" aria-labelledby="rpc-heading"><h2 class="rpc-title" id="rpc-heading">Analytics preferences</h2><p class="rpc-copy">With your permission, Google Analytics helps me understand visits and which portfolio pages are useful. Optional analytics cookies are off until you allow them. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google privacy information</a>.</p><div class="rpc-actions"><button type="button" data-rpc="deny">Decline analytics</button><button type="button" data-rpc="allow">Allow analytics</button></div></section><button type="button" class="rpc-setting" data-rpc="settings" aria-expanded="false" aria-controls="rpc-panel">Privacy settings</button>';
    document.body.appendChild(root);
    const panel = root.querySelector('.rpc-panel'), settings = root.querySelector('.rpc-setting');
    function show(open) { panel.hidden = !open; settings.hidden = open; settings.setAttribute('aria-expanded', String(open)); }
    show(choice !== 'allow' && choice !== 'deny');
    root.addEventListener('click', e => {
      const b = e.target.closest('button[data-rpc]');
      if (!b) return;
      if (b.dataset.rpc === 'settings') { show(true); root.querySelector('[data-rpc="deny"]').focus(); return; }
      const allow = b.dataset.rpc === 'allow';
      remember(allow ? 'allow' : 'deny');
      if (allow) start();
      else {
        window['ga-disable-' + id] = true;
        clearAnalyticsCookies();
        if (loaded) { location.reload(); return; }
      }
      show(false);
      settings.focus();
    });
    window.addEventListener('storage', e => {
      if (e.key === key && e.newValue !== choice) {
        choice = e.newValue;
        if (choice === 'allow') { start(); show(false); }
        else { window['ga-disable-' + id] = true; clearAnalyticsCookies(); if (loaded) location.reload(); else show(choice !== 'deny'); }
      }
    });
  }
  if (choice === 'allow') start();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true }); else mount();
})();
