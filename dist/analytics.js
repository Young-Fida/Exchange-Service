// Only fixed action names are collected; never DOM text, form values or coordinates.
(() => {
  const actions = [
    ['#start-exchange, .currency-art', 'exchange_start_clicked'],
    ['[data-tab]', 'navigation_clicked'],
    ['[data-go]', 'navigation_clicked'],
    ['[data-lang]', 'language_selected'],
    ['#more-button', 'faq_opened'],
    ['#stay-exchange', 'exchange_exit_cancelled'],
    ['#discard-exchange', 'exchange_exit_confirmed'],
    ['#open-verification', 'demo_verification_opened'],
    ['[data-auth-method]', 'demo_method_selected'],
    ['[data-auth-start]', 'demo_verification_start_clicked'],
    ['[data-auth-capture]', 'demo_capture_clicked'],
    ['[data-auth-back]', 'demo_verification_back_clicked'],
    ['[data-rate-chart]', 'rate_chart_opened'],
    ['#retry-rates', 'rates_retry_clicked'],
    ['.real-location', 'map_location_clicked'],
    ['.real-atm-option, [data-place]', 'atm_selected'],
    ['.start-walking, #directions', 'walking_control_clicked'],
    ['.map-back', 'map_back_clicked'],
    ['.proximity-enable', 'pickup_refresh_clicked'],
    ['.ticket-digits, #copy-code', 'withdrawal_copy_clicked'],
    ['.ticket-qr', 'withdrawal_qr_clicked'],
    ['#reissue', 'withdrawal_reissue_clicked']
  ];
  const pages = new Set(['home','exchange','apply','loading','code','map','done']);
  window.trackExchangeEvent = name => {
    try {
      const page = location.hash.slice(2);
      if (typeof window.gtag === 'function') window.gtag('event', name, {
        screen_name: pages.has(page) ? page : 'home',
        app_mode: 'prototype'
      });
    } catch (_) { /* Analytics must never interrupt the app. */ }
  };
  // Capture runs before application handlers replace the clicked element.
  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    if (event.target.closest(':disabled, [aria-disabled="true"]')) return;
    for (const [selector, name] of actions) {
      if (event.target.closest(selector)) { window.trackExchangeEvent(name); break; }
    }
  }, true);
})();
