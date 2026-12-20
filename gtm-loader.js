/* Consent-gated Google Tag Manager loader for Wally Street. */
(function (window, document) {
  'use strict';

  var CONTAINER_ID = 'GTM-5ZPPLG9M';
  var CONSENT_KEY = 'stockgpt:consent';
  var loaded = false;

  function hasAnalyticsConsent() {
    try {
      var choice = JSON.parse(window.localStorage.getItem(CONSENT_KEY) || 'null');
      return !!(choice && choice.a === 1);
    } catch (error) {
      return false;
    }
  }

  function loadTagManager() {
    if (loaded || !hasAnalyticsConsent()) return;
    loaded = true;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      'gtm.start': new Date().getTime(),
      event: 'gtm.js'
    });

    var firstScript = document.getElementsByTagName('script')[0];
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtm.js?id=' + CONTAINER_ID;
    firstScript.parentNode.insertBefore(tag, firstScript);
  }

  window.wallyLoadGTM = loadTagManager;
  loadTagManager();
})(window, document);
