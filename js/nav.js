// js/nav.js — sidebar active state, search filter, theme toggle, prev/next navigation
(function() {
  'use strict';

  // ── Theme toggle ────────────────────────────────────────────────────────
  var themeToggle = document.getElementById('theme-toggle');
  var savedTheme = localStorage.getItem('docs-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  if (themeToggle) {
    updateThemeIcon(savedTheme);
    themeToggle.addEventListener('click', function() {
      var current = document.documentElement.getAttribute('data-theme');
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('docs-theme', next);
      updateThemeIcon(next);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeToggle) return;
    var svg = theme === 'dark'
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
    themeToggle.innerHTML = svg + '<span>' + (theme === 'dark' ? 'Light Mode' : 'Dark Mode') + '</span>';
  }

  // ── Active nav state ────────────────────────────────────────────────────
  var currentPath = window.location.pathname;
  var links = document.querySelectorAll('.nav-link');

  links.forEach(function(link) {
    link.classList.remove('active');
    var href = link.getAttribute('href');
    if (href === '/') {
      if (currentPath === '/' || currentPath.endsWith('/index.html')) {
        link.classList.add('active');
      }
    } else if (href && currentPath.endsWith(href)) {
      link.classList.add('active');
    }
  });

  // ── Search filter ───────────────────────────────────────────────────────
  var searchInput = document.getElementById('nav-search');
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      var query = searchInput.value.toLowerCase();
      links.forEach(function(link) {
        var text = link.textContent.trim().toLowerCase();
        var li = link.parentElement;
        if (li) {
          li.style.display = text.indexOf(query) !== -1 ? '' : 'none';
        }
      });
    });
  }

  // ── Keyboard shortcut: / to focus search ────────────────────────────────
  document.addEventListener('keydown', function(e) {
    if (e.key === '/' && document.activeElement !== searchInput && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
      e.preventDefault();
      if (searchInput) searchInput.focus();
    }
  });

  // ── Prev/Next page navigation ───────────────────────────────────────────
  var pageNav = document.querySelector('.page-nav');
  if (!pageNav) {
    // Build prev/next from data attributes if they exist on main
    var mainEl = document.querySelector('.content');
    if (mainEl) {
      var prevHref = mainEl.getAttribute('data-prev');
      var prevTitle = mainEl.getAttribute('data-prev-title');
      var nextHref = mainEl.getAttribute('data-next');
      var nextTitle = mainEl.getAttribute('data-next-title');

      if (prevHref || nextHref) {
        var nav = document.createElement('div');
        nav.className = 'page-nav';

        if (prevHref) {
          var prevLink = document.createElement('a');
          prevLink.className = 'page-nav-link prev';
          prevLink.href = prevHref;
          var prevLabel = document.createElement('span');
          prevLabel.className = 'page-nav-label';
          prevLabel.textContent = 'Previous';
          var prevTitleEl = document.createElement('span');
          prevTitleEl.className = 'page-nav-title';
          prevTitleEl.textContent = prevTitle || '';
          prevLink.appendChild(prevLabel);
          prevLink.appendChild(prevTitleEl);
          nav.appendChild(prevLink);
        } else {
          // Spacer to keep "next" aligned right
          var spacer = document.createElement('div');
          nav.appendChild(spacer);
        }

        if (nextHref) {
          var nextLink = document.createElement('a');
          nextLink.className = 'page-nav-link next';
          nextLink.href = nextHref;
          var nextLabel = document.createElement('span');
          nextLabel.className = 'page-nav-label';
          nextLabel.textContent = 'Next';
          var nextTitleEl = document.createElement('span');
          nextTitleEl.className = 'page-nav-title';
          nextTitleEl.textContent = nextTitle || '';
          nextLink.appendChild(nextLabel);
          nextLink.appendChild(nextTitleEl);
          nav.appendChild(nextLink);
        }

        mainEl.appendChild(nav);
      }
    }
  }
})();
