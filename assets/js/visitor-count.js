(function () {
  'use strict';

  var key = 'homepage-exclude-visits';
  var preference = new URLSearchParams(window.location.search).get('exclude_visits');
  var excluded = preference === '1';
  try {
    if (preference === '1') window.localStorage.setItem(key, '1');
    if (preference === '0') window.localStorage.removeItem(key);
    excluded = excluded || window.localStorage.getItem(key) === '1';
  } catch (error) {
    // The URL preference still applies when browser storage is unavailable.
  }

  var counter = document.querySelector('.visitor-count');
  var production = window.location.hostname === 'pengxiang-fu.github.io';

  if (!production || excluded) {
    if (counter) counter.textContent = excluded
      ? 'Your visits are excluded.'
      : 'Visitor statistics disabled in local preview.';
    return;
  }

  var value = document.getElementById('vercount_value_site_uv');
  var fallback = document.getElementById('visitor-count-status');
  var hasValue = function () {
    return value && /^\d[\d,]*$/.test(value.textContent.trim());
  };
  var showFailure = function () {
    if (!hasValue() && fallback) {
      fallback.textContent = 'Visitor count temporarily unavailable';
      fallback.hidden = false;
      var container = document.getElementById('vercount_container_site_uv');
      if (container) container.style.display = 'none';
    }
  };
  var observer;
  if (value && fallback) {
    observer = new MutationObserver(function () {
      if (hasValue()) {
        fallback.hidden = true;
        clearTimeout(timeout);
        observer.disconnect();
      }
    });
    observer.observe(value, { childList: true, characterData: true, subtree: true });
  }
  var timeout = setTimeout(showFailure, 10000);
  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://events.vercount.one/js';
  script.onerror = showFailure;
  document.head.appendChild(script);
}());
