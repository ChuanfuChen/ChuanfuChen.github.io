/* ---------------------------------------------------------------------------
   Language switcher behaviour.
   The switcher itself is plain <a> links inside a CSS-driven menu, so switching
   works without JS. This file (1) opens the menu on tap for touch devices,
   which have no hover, (2) remembers the reader's choice across visits and
   (3) can send returning readers straight to their preferred language when the
   site owner enables `i18n.auto_redirect` in _config.yml.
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

  /* Hover is handled by CSS. Touch screens have no hover, so the button toggles
     the menu explicitly and clicking anywhere else closes it again. */
  Array.prototype.slice.call(document.querySelectorAll('[data-i18n-switch]')).forEach(function (widget) {
    var trigger = widget.querySelector('.i18n-trigger');
    if (!trigger) return;

    function close() {
      widget.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
    }

    trigger.addEventListener('click', function (event) {
      event.preventDefault();
      var open = widget.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    widget.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' || event.key === 'Esc') {
        close();
        trigger.focus();
      }
    });

    widget.addEventListener('focusout', function () {
      window.setTimeout(function () {
        if (!widget.contains(document.activeElement)) close();
      }, 0);
    });

    document.addEventListener('click', function (event) {
      if (!widget.contains(event.target)) close();
    });
  });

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
