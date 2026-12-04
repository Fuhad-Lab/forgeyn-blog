/* Forgeyn blog — blog.forgeyn.com
   No dependencies. Progressive enhancement only: every feature degrades to
   readable HTML when JS is unavailable. */
(function () {
  'use strict';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ======================================================================
     Theme (initial value is set by a tiny inline script in <head>)
     ====================================================================== */
  var THEME_KEY = 'forgeyn-blog-theme';

  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function syncThemeChrome() {
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', currentTheme() === 'dark' ? '#131314' : '#ffffff');
    $$('[data-theme-toggle]').forEach(function (btn) {
      var toDark = currentTheme() === 'light';
      btn.setAttribute('aria-label', toDark ? 'Switch to dark mode' : 'Switch to light mode');
      btn.setAttribute('aria-pressed', String(currentTheme() === 'dark'));
    });
  }

  $$('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* private mode */ }
      syncThemeChrome();
    });
  });
  syncThemeChrome();

  /* ======================================================================
     Desktop mega dropdowns: open on hover AND keyboard focus, click toggles
     ====================================================================== */
  var navItems = $$('.nav-item--panel');

  function closePanel(item) {
    item.classList.remove('is-open');
    var btn = $('.nav-link', item);
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function closeAllPanels(except) {
    navItems.forEach(function (item) { if (item !== except) closePanel(item); });
  }

  navItems.forEach(function (item) {
    var btn = $('.nav-link', item);
    var closeTimer = null;

    function open() {
      clearTimeout(closeTimer);
      closeAllPanels(item);
      item.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
    }
    function closeSoon() {
      clearTimeout(closeTimer);
      closeTimer = setTimeout(function () { closePanel(item); }, 140);
    }

    item.addEventListener('mouseenter', open);
    item.addEventListener('mouseleave', closeSoon);
    item.addEventListener('focusin', function () { clearTimeout(closeTimer); open(); });
    item.addEventListener('focusout', function () {
      clearTimeout(closeTimer);
      closeTimer = setTimeout(function () {
        if (!item.contains(document.activeElement)) closePanel(item);
      }, 20);
    });
    btn.addEventListener('click', function () {
      if (item.classList.contains('is-open')) { closePanel(item); } else { open(); }
    });
    /* Escape closes; focus is left where it is (moving it would re-fire
       the focusin opener below and instantly reopen the panel). */
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.key === 'Esc') {
        clearTimeout(closeTimer);
        closePanel(item);
      }
    });
  });

  /* Close panels when clicking elsewhere */
  document.addEventListener('click', function (e) {
    navItems.forEach(function (item) {
      if (!item.contains(e.target)) closePanel(item);
    });
  });

  /* ======================================================================
     Region / language disclosure
     ====================================================================== */
  $$('[data-region-toggle]').forEach(function (btn) {
    var menu = $('#' + btn.getAttribute('aria-controls'));
    if (!menu) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = menu.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', function (e) {
      if (!menu.contains(e.target) && e.target !== btn) {
        menu.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        menu.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  });

  /* ======================================================================
     Mobile menu
     ====================================================================== */
  var mobileMenu = $('#mobile-menu');
  var menuOpenBtn = $('#menu-open');
  var menuCloseBtn = $('#menu-close');

  function focusables(el) {
    return $$('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])', el)
      .filter(function (n) { return n.offsetParent !== null || n === document.activeElement; });
  }

  function trapTab(container, e) {
    var f = focusables(container);
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  if (mobileMenu && menuOpenBtn && menuCloseBtn) {
    function openMenu() {
      closeAllPanels();
      mobileMenu.classList.add('is-open');
      mobileMenu.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      menuCloseBtn.focus();
    }
    function closeMenu() {
      mobileMenu.classList.remove('is-open');
      mobileMenu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      menuOpenBtn.focus();
    }
    menuOpenBtn.addEventListener('click', openMenu);
    menuCloseBtn.addEventListener('click', closeMenu);
    mobileMenu.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') trapTab(mobileMenu, e);
      if (e.key === 'Escape' || e.key === 'Esc') closeMenu();
    });

    /* Accordions inside the mobile menu */
    $$('.mm-acc', mobileMenu).forEach(function (acc) {
      var btn = $('.mm-link', acc);
      var sub = $('.mm-sub', acc);
      btn.addEventListener('click', function () {
        var open = sub.classList.toggle('is-open');
        acc.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', String(open));
      });
    });
  }

  /* ======================================================================
     Search overlay
     ====================================================================== */
  var SEARCH_INDEX = [
    {
      title: 'Introducing FSP, a security scanner that shows its work',
      category: 'Announcements',
      date: 'Dec. 4, 2026',
      snippet: 'One command reads your whole repo and comes back with prioritized findings, evidence attached.',
      url: 'fsp.html'
    },
    {
      title: 'Forgeyn Studio is live',
      category: 'Products',
      date: 'Nov. 21, 2026',
      snippet: 'Describe what you want built, watch the sandboxes do the work, get a deployed app at the end.',
      url: 'studio.html'
    },
    {
      title: 'How we meter agent work now',
      category: 'Engineering',
      date: 'Dec. 3, 2026',
      snippet: 'Tokens split three ways, sandbox time measured from inside the machine, and limits that answer honestly.',
      url: 'metering.html'
    },
    {
      title: 'Why we built our own task orchestrator',
      category: 'Engineering',
      date: 'Nov. 12, 2026',
      snippet: 'Long agent runs needed something that keeps them on the rails. So we built it.',
      url: 'orchestrator.html'
    },
    {
      title: 'See the platform',
      category: 'Products',
      date: 'forgeyn.com',
      snippet: 'Build with agents on Forgeyn — sandboxes, metering and tooling in one place.',
      url: 'https://forgeyn.com'
    }
  ];

  var overlay = $('#search-overlay');

  if (overlay) {
    var input = $('.search-input', overlay);
    var results = $('#search-results');
    var closeBtn = $('.search-close', overlay);
    var backdrop = $('.search-backdrop', overlay);
    var lastFocused = null;

    function renderResults(query) {
      var q = query.trim().toLowerCase();
      var matches = !q ? SEARCH_INDEX : SEARCH_INDEX.filter(function (item) {
        return (item.title + ' ' + item.snippet + ' ' + item.category).toLowerCase().indexOf(q) !== -1;
      });
      results.innerHTML = '';
      if (!matches.length) {
        var empty = document.createElement('li');
        empty.className = 'search-empty';
        empty.textContent = 'No results for that.';
        results.appendChild(empty);
        return;
      }
      matches.forEach(function (item) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = item.url;
        a.className = 'search-result';
        var top = document.createElement('div');
        top.className = 'search-result__top';
        var t = document.createElement('span');
        t.className = 'search-result__title';
        t.textContent = item.title;
        var m = document.createElement('span');
        m.className = 'search-result__meta';
        m.textContent = item.category + ' · ' + item.date;
        top.appendChild(t); top.appendChild(m);
        var s = document.createElement('div');
        s.className = 'search-result__snippet';
        s.textContent = item.snippet;
        a.appendChild(top); a.appendChild(s);
        li.appendChild(a);
        results.appendChild(li);
      });
    }

    function openSearch() {
      lastFocused = document.activeElement;
      closeAllPanels();
      overlay.hidden = false;
      document.body.style.overflow = 'hidden';
      renderResults(input.value);
      input.focus();
    }
    function closeSearch() {
      overlay.hidden = true;
      document.body.style.overflow = '';
      if (lastFocused && lastFocused.focus) lastFocused.focus();
    }

    $$('[data-search-open]').forEach(function (btn) {
      btn.addEventListener('click', openSearch);
    });
    closeBtn.addEventListener('click', closeSearch);
    backdrop.addEventListener('click', closeSearch);

    input.addEventListener('input', function () { renderResults(input.value); });

    overlay.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); closeSearch(); }
      if (e.key === 'Tab') trapTab(overlay, e);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        var links = $$('.search-result', overlay);
        if (!links.length) return;
        e.preventDefault();
        var idx = links.indexOf(document.activeElement);
        if (e.key === 'ArrowDown') links[(idx + 1) % links.length].focus();
        else links[(idx <= 0 ? links.length : idx) - 1].focus();
      }
    });
  }

  /* ======================================================================
     Newsletter form (client-side only, honest no-op)
     ====================================================================== */
  $$('[data-newsletter-form]').forEach(function (form) {
    var email = $('.newsletter__input', form);
    var scope = form.closest('.newsletter__inner') || form.parentElement;
    var error = $('.newsletter__error', scope);
    var wrap = form.closest('.newsletter');
    var success = wrap ? $('.newsletter__success', wrap) : null;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var value = email.value.trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!valid) {
        email.setAttribute('aria-invalid', 'true');
        error.textContent = 'Please enter a valid email address.';
        error.hidden = false;
        email.focus();
        return;
      }
      if (success) {
        form.hidden = true;
        $('.newsletter__privacy', wrap).hidden = true;
        success.hidden = false;
        var title = $('.newsletter__success-title', success);
        if (title) { title.setAttribute('tabindex', '-1'); title.focus(); }
      }
    });
    email.addEventListener('input', function () {
      email.removeAttribute('aria-invalid');
      error.hidden = true;
    });
  });

  /* ======================================================================
     "What's new" expanders
     ====================================================================== */
  $$('.nf-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.nf-item');
      var extra = $('.nf-extra', item);
      var open = extra.classList.toggle('is-open');
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      $('.nf-toggle__label', btn).textContent = open ? 'Read less' : 'Read more';
    });
  });

  /* ======================================================================
     Copy link buttons
     ====================================================================== */
  $$('[data-copy-link]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var url = location.href.split('#')[0];
      var done = function () {
        var label = $('.share-btn__label', btn);
        btn.classList.add('is-copied');
        label.textContent = 'Copied';
        setTimeout(function () {
          btn.classList.remove('is-copied');
          label.textContent = 'Copy link';
        }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = url;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) { /* no-op */ }
        document.body.removeChild(ta);
        done();
      }
    });
  });
})();
