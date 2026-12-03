/* ---------------------------------------------------------------------------
   Language switcher behaviour.
   The switcher itself is plain <a> links, so switching works without JS. This
   file only (1) remembers the reader's choice across visits and (2) can send
   returning readers straight to their preferred language when the site owner
   enables `i18n.auto_redirect` in _config.yml.
   --------------------------------------------------------------------------- */
(function () {
  var STORAGE_KEY = 'preferred-lang';
  var html = document.documentElement;
  var current = (html.getAttribute('lang') || 'en').split('-')[0];

  try {
    window.localStorage.setItem(STORAGE_KEY, current);
  } catch (e) {
    /* private mode / storage disabled — nothing to do */
  }

  var options = Array.prototype.slice.call(document.querySelectorAll('[data-i18n-switch] .i18n-option'));

  options.forEach(function (option) {
    option.addEventListener('click', function () {
      try {
        window.localStorage.setItem(STORAGE_KEY, option.getAttribute('data-lang'));
      } catch (e) {
        /* ignore */
      }
    });
  });

  var config = window.siteI18n || {};
  if (!config.autoRedirect) return;

  var stored = null;
  try {
    stored = window.localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    return;
  }
  if (!stored || stored === current) return;

  var match = options.filter(function (option) {
    return option.getAttribute('data-lang') === stored && !option.classList.contains('is-fallback');
  })[0];

  if (match && match.href) {
    window.location.replace(match.href);
  }
})();
