/* CalcHub - Shared utilities + components */
(function () {
  'use strict';

  // ===== CURRENCY =====
  var CURRENCIES = {
    USD: { symbol: '$', name: 'US Dollar' },
    EUR: { symbol: '€', name: 'Euro' },
    GBP: { symbol: '£', name: 'British Pound' },
    INR: { symbol: '₹', name: 'Indian Rupee' },
    JPY: { symbol: '¥', name: 'Japanese Yen' },
    AUD: { symbol: 'A$', name: 'Australian Dollar' },
    CAD: { symbol: 'C$', name: 'Canadian Dollar' },
    CHF: { symbol: 'CHF', name: 'Swiss Franc' },
    CNY: { symbol: '¥', name: 'Chinese Yuan' },
    SGD: { symbol: 'S$', name: 'Singapore Dollar' },
    AED: { symbol: 'AED', name: 'UAE Dirham' },
    BRL: { symbol: 'R$', name: 'Brazilian Real' },
    ZAR: { symbol: 'R', name: 'South African Rand' },
    MXN: { symbol: 'Mex$', name: 'Mexican Peso' },
    KRW: { symbol: '₩', name: 'Korean Won' }
  };

  function getCurrency() {
    var saved;
    try { saved = localStorage.getItem('calchub_currency'); } catch (e) {}
    if (saved && CURRENCIES[saved]) return saved;
    try {
      var loc = (navigator.language || '').toLowerCase();
      if (loc.indexOf('in') >= 0 && loc.indexOf('hi') === 0) return 'INR';
    } catch (e) {}
    return 'USD';
  }
  function setCurrency(code) {
    if (!CURRENCIES[code]) return;
    try { localStorage.setItem('calchub_currency', code); } catch (e) {}
    document.documentElement.setAttribute('data-currency', code);
    document.querySelectorAll('[data-currency-symbol]').forEach(function (el) {
      el.textContent = CURRENCIES[code].symbol;
    });
    window.dispatchEvent(new Event('currencychange'));
  }
  window.calchubCurrencies = CURRENCIES;
  window.calchubGetCurrency = getCurrency;
  window.calchubSetCurrency = setCurrency;

  // ===== FORMATTING =====
  window.fmtNum = function (n, decimals) {
    if (!isFinite(n)) return '0';
    decimals = decimals == null ? 0 : decimals;
    var sign = n < 0 ? '-' : '';
    n = Math.abs(n);
    var parts = n.toFixed(decimals).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return sign + parts.join('.');
  };

  window.fmtMoney = function (n, decimals) {
    var c = getCurrency();
    return CURRENCIES[c].symbol + window.fmtNum(n, decimals);
  };

  window.fmtCompact = function (n) {
    if (!isFinite(n)) return '0';
    var c = getCurrency(), sym = CURRENCIES[c].symbol;
    var abs = Math.abs(n);
    if (abs >= 1e9) return sym + (n / 1e9).toFixed(2) + 'B';
    if (abs >= 1e6) return sym + (n / 1e6).toFixed(2) + 'M';
    if (abs >= 1e3) return sym + (n / 1e3).toFixed(1) + 'K';
    return sym + Math.round(n);
  };

  window.fmtRupee = function (n, decimals) { return '₹' + window.fmtNum(n, decimals); };
  window.fmtINR = window.fmtNum;

  // ===== COPY =====
  window.calchubCopy = function (text, btn) {
    function flash(b) {
      if (!b) return;
      var orig = b.textContent;
      b.textContent = 'Copied!';
      setTimeout(function () { b.textContent = orig; }, 1200);
    }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(function () { flash(btn); });
    } else {
      var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); flash(btn); } catch (e) {}
      document.body.removeChild(ta);
    }
  };

  // ===== CUSTOM SELECT (searchable) =====
  function enhanceSelect(sel) {
    if (sel.dataset.enhanced) return;
    sel.dataset.enhanced = '1';
    sel.style.display = 'none';

    var wrap = document.createElement('div');
    wrap.className = 'chsel';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chsel-btn';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    var label = document.createElement('span');
    label.className = 'chsel-label';
    btn.appendChild(label);
    wrap.appendChild(btn);

    var panel = document.createElement('div');
    panel.className = 'chsel-panel';
    var searchWrap = document.createElement('div');
    searchWrap.className = 'chsel-search';
    var search = document.createElement('input');
    search.type = 'text';
    search.placeholder = 'Search...';
    search.autocomplete = 'off';
    searchWrap.appendChild(search);
    var list = document.createElement('div');
    list.className = 'chsel-list';
    list.setAttribute('role', 'listbox');
    panel.appendChild(searchWrap);
    panel.appendChild(list);
    wrap.appendChild(panel);

    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel);

    function getOptions() {
      return Array.from(sel.options).map(function (o, i) {
        return { value: o.value, text: o.textContent, disabled: o.disabled, index: i };
      });
    }

    function setLabel() {
      var opt = sel.options[sel.selectedIndex];
      label.textContent = opt ? opt.textContent : '';
    }

    function renderList(filter) {
      var q = (filter || '').trim().toLowerCase();
      var opts = getOptions();
      list.innerHTML = '';
      var any = false;
      opts.forEach(function (o) {
        if (q && o.text.toLowerCase().indexOf(q) < 0) return;
        any = true;
        var item = document.createElement('div');
        item.className = 'chsel-opt';
        if (o.value === sel.value) item.classList.add('selected');
        item.textContent = o.text;
        item.dataset.value = o.value;
        item.setAttribute('role', 'option');
        item.addEventListener('click', function () {
          sel.value = o.value;
          setLabel();
          close();
          sel.dispatchEvent(new Event('change', { bubbles: true }));
          sel.dispatchEvent(new Event('input', { bubbles: true }));
        });
        list.appendChild(item);
      });
      if (!any) {
        var empty = document.createElement('div');
        empty.className = 'chsel-empty';
        empty.textContent = 'No matches';
        list.appendChild(empty);
      }
    }

    var activeIdx = -1;
    function highlight(idx) {
      var items = list.querySelectorAll('.chsel-opt');
      if (!items.length) return;
      items.forEach(function (it, i) { it.classList.toggle('active', i === idx); });
      activeIdx = idx;
      var el = items[idx];
      if (el) el.scrollIntoView({ block: 'nearest' });
    }

    function open() {
      panel.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      search.value = '';
      renderList('');
      // Scroll selected into view
      var selectedItem = list.querySelector('.chsel-opt.selected');
      if (selectedItem) selectedItem.scrollIntoView({ block: 'center' });
      setTimeout(function () { search.focus(); }, 50);
    }
    function close() {
      panel.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      activeIdx = -1;
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (panel.classList.contains('open')) close(); else open();
    });

    search.addEventListener('input', function () {
      renderList(search.value);
      activeIdx = -1;
    });

    search.addEventListener('keydown', function (e) {
      var items = list.querySelectorAll('.chsel-opt');
      if (e.key === 'ArrowDown') { e.preventDefault(); highlight(Math.min(items.length - 1, activeIdx + 1)); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); highlight(Math.max(0, activeIdx - 1)); }
      else if (e.key === 'Enter') { e.preventDefault(); if (activeIdx >= 0 && items[activeIdx]) items[activeIdx].click(); }
      else if (e.key === 'Escape') { close(); btn.focus(); }
    });

    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) close();
    });

    // Re-render if original <select> changes externally
    var obs = new MutationObserver(function () { setLabel(); });
    obs.observe(sel, { childList: true, attributes: true, subtree: true });

    // If page code changes sel.value, also refresh
    sel.addEventListener('change', setLabel);

    setLabel();
  }

  // ===== CUSTOM DATE PICKER =====
  function enhanceDate(input) {
    if (input.dataset.enhanced) return;
    input.dataset.enhanced = '1';

    var withTime = input.type === 'datetime-local';
    input.style.display = 'none';
    // Reset any inline styles the original input had (left padding, font, etc. don't matter now)
    input.removeAttribute('style');
    input.style.display = 'none';

    var wrap = document.createElement('div');
    wrap.className = 'chdate-wrap';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chdate-btn empty';
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.setAttribute('aria-expanded', 'false');
    var btnText = document.createElement('span');
    btnText.className = 'chdate-text';
    btn.appendChild(btnText);
    wrap.appendChild(btn);

    var panel = document.createElement('div');
    panel.className = 'chdate-panel';
    wrap.appendChild(panel);

    // If parent is an empty-purpose .input-wrap, unwrap it so we don't double-border
    var parent = input.parentNode;
    if (parent && parent.classList && parent.classList.contains('input-wrap')) {
      // Move the wrap to where the input-wrap was
      parent.parentNode.insertBefore(wrap, parent);
      wrap.appendChild(input);
      // Remove the now-empty input-wrap (only if it has no other meaningful children)
      if (parent.children.length === 0) parent.parentNode.removeChild(parent);
    } else {
      input.parentNode.insertBefore(wrap, input);
      wrap.appendChild(input);
    }

    // State
    var sel = null; // selected Date or null
    var view = new Date();
    var hh = 0, mm = 0;

    function parseValue() {
      if (!input.value) { sel = null; view = new Date(); return; }
      var d;
      if (withTime) d = new Date(input.value);
      else { var p = input.value.split('-'); d = new Date(+p[0], +p[1] - 1, +p[2]); }
      if (!isNaN(d)) { sel = d; view = new Date(d); hh = d.getHours(); mm = d.getMinutes(); }
    }
    function fmtDisplay(d) {
      if (!d) return withTime ? 'Pick date & time' : 'Pick date';
      var dateStr = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
      if (!withTime) return dateStr;
      var t = d.getHours(), m = d.getMinutes();
      var ampm = t >= 12 ? 'PM' : 'AM'; var h12 = t % 12 || 12;
      return dateStr + ' | ' + h12 + ':' + (m < 10 ? '0' + m : m) + ' ' + ampm;
    }
    function fmtValue(d) {
      var pad = function (n) { return n < 10 ? '0' + n : n; };
      var ymd = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
      if (!withTime) return ymd;
      return ymd + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
    }

    function renderPanel() {
      var year = view.getFullYear(), month = view.getMonth();
      var firstDay = new Date(year, month, 1);
      var startWeekday = firstDay.getDay();
      var daysInMonth = new Date(year, month + 1, 0).getDate();
      var prevDays = new Date(year, month, 0).getDate();
      var months = ['January','February','March','April','May','June','July','August','September','October','November','December'];

      var monthOpts = months.map(function (m, i) { return '<option value="' + i + '"' + (i === month ? ' selected' : '') + '>' + m + '</option>'; }).join('');
      var years = [];
      for (var y = year - 60; y <= year + 30; y++) years.push('<option value="' + y + '"' + (y === year ? ' selected' : '') + '>' + y + '</option>');
      var dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

      var html = '<div class="chdate-head">';
      html += '<button type="button" class="chdate-nav" data-nav="-1" aria-label="Previous month">‹</button>';
      html += '<div style="display:flex;gap:6px;flex:1;justify-content:center">';
      html += '<select class="chdate-month">' + monthOpts + '</select>';
      html += '<select class="chdate-year">' + years.join('') + '</select>';
      html += '</div>';
      html += '<button type="button" class="chdate-nav" data-nav="1" aria-label="Next month">›</button>';
      html += '</div>';
      html += '<div class="chdate-grid">';
      dayNames.forEach(function (dn) { html += '<div class="chdate-dn">' + dn + '</div>'; });

      // Previous month days
      for (var i = startWeekday - 1; i >= 0; i--) {
        html += '<button type="button" class="chdate-day other" disabled>' + (prevDays - i) + '</button>';
      }
      // Current month days
      var today = new Date(); var todayY = today.getFullYear(), todayM = today.getMonth(), todayD = today.getDate();
      for (var d = 1; d <= daysInMonth; d++) {
        var cls = 'chdate-day';
        if (d === todayD && month === todayM && year === todayY) cls += ' today';
        if (sel && d === sel.getDate() && month === sel.getMonth() && year === sel.getFullYear()) cls += ' selected';
        html += '<button type="button" class="' + cls + '" data-day="' + d + '">' + d + '</button>';
      }
      // Next month padding
      var totalCells = startWeekday + daysInMonth;
      var trailing = (7 - (totalCells % 7)) % 7;
      for (var t = 1; t <= trailing; t++) {
        html += '<button type="button" class="chdate-day other" disabled>' + t + '</button>';
      }
      html += '</div>';

      if (withTime) {
        var displayHH = sel ? sel.getHours() : (hh || 0);
        var displayMM = sel ? sel.getMinutes() : (mm || 0);
        html += '<div class="chdate-time">';
        html += '<span class="chdate-time-label">Time</span>';
        html += '<input type="number" class="chdate-hh" min="0" max="23" value="' + (displayHH < 10 ? '0' + displayHH : displayHH) + '">';
        html += '<span>:</span>';
        html += '<input type="number" class="chdate-mm" min="0" max="59" value="' + (displayMM < 10 ? '0' + displayMM : displayMM) + '">';
        html += '</div>';
      }

      html += '<div class="chdate-actions">';
      html += '<button type="button" data-act="today">Today</button>';
      html += '<button type="button" data-act="clear">Clear</button>';
      html += '<button type="button" data-act="done" class="primary">Done</button>';
      html += '</div>';

      panel.innerHTML = html;

      // Bind events
      panel.querySelectorAll('[data-nav]').forEach(function (b) {
        b.addEventListener('click', function () { view.setMonth(view.getMonth() + (+b.dataset.nav)); renderPanel(); });
      });
      panel.querySelector('.chdate-month').addEventListener('change', function (e) { view.setMonth(+e.target.value); renderPanel(); });
      panel.querySelector('.chdate-year').addEventListener('change', function (e) { view.setFullYear(+e.target.value); renderPanel(); });
      panel.querySelectorAll('[data-day]').forEach(function (b) {
        b.addEventListener('click', function () {
          var d = +b.dataset.day;
          var dt = new Date(view.getFullYear(), view.getMonth(), d, withTime ? hh : 0, withTime ? mm : 0);
          sel = dt;
          if (!withTime) {
            commit(); close();
          } else {
            // Update only the day; re-render to show selection
            renderPanel();
          }
        });
      });
      if (withTime) {
        var hhI = panel.querySelector('.chdate-hh'), mmI = panel.querySelector('.chdate-mm');
        function syncTime() {
          hh = Math.max(0, Math.min(23, +hhI.value || 0));
          mm = Math.max(0, Math.min(59, +mmI.value || 0));
          if (sel) { sel.setHours(hh); sel.setMinutes(mm); }
        }
        hhI.addEventListener('input', syncTime);
        mmI.addEventListener('input', syncTime);
      }
      panel.querySelector('[data-act="today"]').addEventListener('click', function () {
        var t = new Date(); sel = t; view = new Date(t); if (withTime) { hh = t.getHours(); mm = t.getMinutes(); } commit(); close();
      });
      panel.querySelector('[data-act="clear"]').addEventListener('click', function () {
        sel = null; input.value = ''; updateBtn(); close();
      });
      panel.querySelector('[data-act="done"]').addEventListener('click', function () {
        commit(); close();
      });
    }

    function commit() {
      if (sel) { input.value = fmtValue(sel); updateBtn(); input.dispatchEvent(new Event('change', { bubbles: true })); input.dispatchEvent(new Event('input', { bubbles: true })); }
    }
    function updateBtn() {
      parseValue();
      btnText.textContent = fmtDisplay(sel);
      btn.classList.toggle('empty', !sel);
    }
    function open() { panel.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); parseValue(); renderPanel(); }
    function close() { panel.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }

    btn.addEventListener('click', function (e) { e.stopPropagation(); if (panel.classList.contains('open')) close(); else open(); });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

    // Re-sync on external value change
    input.addEventListener('change', updateBtn);
    updateBtn();
  }

  // ===== ACTIVE NAV HIGHLIGHTING =====
  // Map path segments to homepage section hashes
  var SECTION_MAP = {
    '/financial/': '#finance',
    '/business/': '#finance',
    '/text/': '#text',
    '/developer/': '#dev',
    '/security/': '#security',
    '/math/': '#calculators',
    '/health/': '#calculators',
    '/time/': '#time',
    '/seo/': '#seo',
    '/generators/': '#generators',
    '/productivity/': '#productivity'
  };

  function currentSegment() {
    var p = location.pathname.toLowerCase();
    for (var seg in SECTION_MAP) {
      if (p.indexOf(seg) >= 0) return SECTION_MAP[seg];
    }
    return '';
  }

  function markActiveNav(currentHash) {
    var seg = currentHash || currentSegment();
    document.querySelectorAll('.nav a').forEach(function (a) {
      a.classList.remove('active');
      var href = a.getAttribute('href');
      if (!href || href === 'index.html' || href === '../index.html' || href === '/') return;
      // Extract hash from links like "../#finance" or "#finance"
      var idx = href.indexOf('#');
      if (idx < 0) return;
      var hash = href.slice(idx);
      if (seg && hash === seg) a.classList.add('active');
    });
  }

  function markActiveFooter() {
    var path = location.pathname.toLowerCase();
    var fileName = path.split('/').pop() || 'index.html';
    var dirName = path.replace(/\/[^/]*$/, '/').toLowerCase();
    document.querySelectorAll('.footer-col a:not(.logo)').forEach(function (a) {
      var href = (a.getAttribute('href') || '').toLowerCase();
      if (!href) return;
      // Resolve to compare; strip ../ prefixes
      var hrefFile = href.split('/').pop();
      var hrefDir = href.replace(/[^/]*$/, '').replace(/^\.\.?\//, '/');
      // Exact filename match - but also check the path leads to current dir if not under root
      if (hrefFile && hrefFile === fileName) {
        // Need to make sure it's the same dir too
        // Roughly: footer link points to currently-loaded page
        var hrefFull = href.replace(/^\.\.?\//, '').replace(/^\//, '');
        var pathTail = path.replace(/^\//, '');
        if (pathTail.endsWith(hrefFull) || pathTail.endsWith('/' + hrefFull)) {
          a.classList.add('active');
        }
      }
    });
  }

  // Scroll-spy: highlight nav based on visible section on homepage
  function setupScrollSpy() {
    var sections = document.querySelectorAll('main > section[id]');
    if (!sections.length) return;
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      // Find the most-visible section
      var best = null, bestRatio = 0;
      entries.forEach(function (e) {
        if (e.intersectionRatio > bestRatio) { bestRatio = e.intersectionRatio; best = e.target; }
      });
      if (best && bestRatio > 0.25) {
        markActiveNav('#' + best.id);
      }
    }, { threshold: [0.25, 0.5, 0.75], rootMargin: '-80px 0px -40% 0px' });
    sections.forEach(function (s) { io.observe(s); });
  }

  // ===== DOM READY =====
  document.addEventListener('DOMContentLoaded', function () {
    document.documentElement.setAttribute('data-currency', getCurrency());

    // Mobile nav
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.nav');
    if (toggle && nav) toggle.addEventListener('click', function () { nav.classList.toggle('open'); });

    // Active highlighting
    markActiveNav();
    markActiveFooter();
    // On the homepage, set up scroll-spy
    var path = location.pathname.toLowerCase();
    if (path === '/' || path.endsWith('/index.html')) {
      setupScrollSpy();
    }

    // Footer year
    var yearEl = document.querySelector('[data-year]');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Currency pickers
    document.querySelectorAll('[data-currency-picker]').forEach(function (host) {
      var cur = getCurrency();
      var sel = document.createElement('select');
      Object.keys(CURRENCIES).forEach(function (code) {
        var o = document.createElement('option');
        o.value = code;
        o.textContent = code + ' - ' + CURRENCIES[code].symbol + ' ' + CURRENCIES[code].name;
        if (code === cur) o.selected = true;
        sel.appendChild(o);
      });
      sel.addEventListener('change', function () { setCurrency(sel.value); });
      host.appendChild(sel);
    });

    // Sync currency symbols
    var cur = getCurrency();
    document.querySelectorAll('[data-currency-symbol]').forEach(function (el) {
      el.textContent = CURRENCIES[cur].symbol;
    });

    // === ENHANCE SELECTS ===
    // Skip selects inside the chdate-head (those need to stay native for now since they're inside a popover and become a chsel inside chsel = bad)
    // Skip selects with data-no-enhance.
    document.querySelectorAll('select').forEach(function (s) {
      if (s.dataset.noEnhance != null) return;
      if (s.closest('.chdate-head')) return;
      enhanceSelect(s);
    });

    // === ENHANCE DATE INPUTS ===
    document.querySelectorAll('input[type="date"], input[type="datetime-local"]').forEach(function (i) {
      if (i.dataset.noEnhance != null) return;
      enhanceDate(i);
    });

    // Re-enhance newly-added selects/dates (e.g., currency picker created above)
    document.querySelectorAll('[data-currency-picker] select').forEach(function (s) {
      if (!s.dataset.enhanced) enhanceSelect(s);
    });

    // Sliders <-> number inputs
    document.querySelectorAll('[data-sync]').forEach(function (el) {
      var target = document.getElementById(el.getAttribute('data-sync'));
      if (!target) return;
      var update = function (src, dest) { if (dest.value !== src.value) dest.value = src.value; };
      el.addEventListener('input', function () { update(el, target); target.dispatchEvent(new Event('input', { bubbles: true })); });
      target.addEventListener('input', function () { update(target, el); });
    });

    // Slider fill
    function paintSlider(s) {
      var min = parseFloat(s.min) || 0, max = parseFloat(s.max) || 100, val = parseFloat(s.value) || 0;
      var pct = ((val - min) / (max - min)) * 100;
      s.style.background = 'linear-gradient(to right, var(--primary) 0%, var(--primary) ' + pct + '%, var(--surface-2) ' + pct + '%, var(--surface-2) 100%)';
    }
    document.querySelectorAll('.slider').forEach(function (s) { paintSlider(s); s.addEventListener('input', function () { paintSlider(s); }); });

    // Homepage search with autosuggest
    var search = document.getElementById('calc-search');
    if (search) {
      // Build index from all live calc-cards (skip "Soon" cards without href)
      var tools = [];
      document.querySelectorAll('.calc-card[href]').forEach(function (card) {
        var titleEl = card.querySelector('.calc-card-title');
        var descEl = card.querySelector('.calc-card-desc');
        var iconEl = card.querySelector('.calc-card-icon');
        if (!titleEl) return;
        // Find which section it's in
        var sec = card.closest('section[id]');
        var catEl = sec ? sec.querySelector('.cat-pill') : null;
        tools.push({
          title: titleEl.textContent.trim(),
          desc: descEl ? descEl.textContent.trim() : '',
          icon: iconEl ? iconEl.textContent.trim() : '',
          iconClass: iconEl ? iconEl.className.replace('calc-card-icon', '').trim() : '',
          cat: catEl ? catEl.textContent.trim() : '',
          href: card.getAttribute('href')
        });
      });

      // Insert results panel
      var box = search.parentElement;
      var panel = document.createElement('div');
      panel.className = 'search-results';
      panel.setAttribute('role', 'listbox');
      box.appendChild(panel);

      var activeIdx = -1;

      function highlight(q, text) {
        if (!q) return text;
        var idx = text.toLowerCase().indexOf(q.toLowerCase());
        if (idx < 0) return text;
        return text.slice(0, idx) + '<mark style="background:var(--accent-light);color:var(--text);padding:0;border-radius:2px">' + text.slice(idx, idx + q.length) + '</mark>' + text.slice(idx + q.length);
      }

      function wordBoundary(haystack, needle) {
        var esc = needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return new RegExp('\\b' + esc, 'i').test(haystack);
      }
      function scoreMatch(t, qWords, ql) {
        var title = t.title.toLowerCase();
        var desc = (t.desc || '').toLowerCase();
        var cat = (t.cat || '').toLowerCase();
        var combined = title + ' ' + desc + ' ' + cat;
        // Require ALL query words to appear somewhere
        if (!qWords.every(function (w) { return combined.indexOf(w) >= 0; })) return 0;
        var score = 0;
        qWords.forEach(function (w) {
          if (title.indexOf(w) === 0) score += 100;          // title starts with word
          else if (wordBoundary(title, w)) score += 75;      // word-boundary in title
          else if (title.indexOf(w) >= 0) score += 40;       // substring in title
          if (desc.indexOf(w) === 0) score += 25;
          else if (wordBoundary(desc, w)) score += 18;
          else if (desc.indexOf(w) >= 0) score += 10;
          if (cat.indexOf(w) >= 0) score += 6;
        });
        if (title === ql) score += 500;                      // exact title match
        if (title.indexOf(ql) === 0) score += 50;            // whole query at start
        return score;
      }

      function render(query) {
        var q = query.trim();
        if (!q) { panel.classList.remove('open'); panel.innerHTML = ''; activeIdx = -1; return; }
        var ql = q.toLowerCase();
        var qWords = ql.split(/\s+/).filter(Boolean);
        var matches = tools
          .map(function (t) { return { t: t, s: scoreMatch(t, qWords, ql) }; })
          .filter(function (m) { return m.s > 0; })
          .sort(function (a, b) {
            if (b.s !== a.s) return b.s - a.s;
            return a.t.title.length - b.t.title.length; // shorter title wins ties
          })
          .slice(0, 15)
          .map(function (m) { return m.t; });
        if (!matches.length) {
          panel.innerHTML = '<div class="search-empty">No tools match <strong>"' + q.replace(/[<>]/g, '') + '"</strong></div>';
          panel.classList.add('open');
          return;
        }
        panel.innerHTML = matches.map(function (t, i) {
          var cat = t.cat ? '<span class="search-item-cat">' + t.cat + '</span>' : '';
          return '<a class="search-item" href="' + t.href + '" data-i="' + i + '" role="option">' +
            '<span class="search-item-icon ' + t.iconClass + '">' + t.icon + '</span>' +
            '<span class="search-item-text">' +
              '<span class="search-item-title">' + highlight(q, t.title) + cat + '</span>' +
              '<span class="search-item-desc">' + highlight(q, t.desc) + '</span>' +
            '</span>' +
            '<span class="search-item-arrow" aria-hidden="true"></span>' +
          '</a>';
        }).join('');
        panel.classList.add('open');
        activeIdx = -1;
      }

      function setActive(idx) {
        var items = panel.querySelectorAll('.search-item');
        if (!items.length) return;
        if (idx < 0) idx = items.length - 1;
        if (idx >= items.length) idx = 0;
        items.forEach(function (it, i) { it.classList.toggle('active', i === idx); });
        activeIdx = idx;
        if (items[idx]) items[idx].scrollIntoView({ block: 'nearest' });
      }

      search.addEventListener('input', function () { render(search.value); });
      search.addEventListener('focus', function () { if (search.value.trim()) render(search.value); });

      search.addEventListener('keydown', function (e) {
        var items = panel.querySelectorAll('.search-item');
        if (e.key === 'ArrowDown') { e.preventDefault(); if (!panel.classList.contains('open') && search.value) render(search.value); setActive(activeIdx + 1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(activeIdx - 1); }
        else if (e.key === 'Enter') {
          if (items.length) {
            e.preventDefault();
            var target = activeIdx >= 0 ? items[activeIdx] : items[0];
            if (target) window.location.href = target.getAttribute('href');
          }
        }
        else if (e.key === 'Escape') { panel.classList.remove('open'); search.blur(); }
      });

      document.addEventListener('click', function (e) {
        if (!box.contains(e.target)) panel.classList.remove('open');
      });
    }
  });

  // Gauge / range bar (horizontal scale with colored zones + marker)
  // ranges: [{from, to, label, color}], value: number to mark, options: { valueLabel, unit }
  window.drawGauge = function (canvas, value, ranges, options) {
    if (!canvas || !ranges || !ranges.length) return;
    options = options || {};
    var ctx = canvas.getContext('2d');
    var dpr = window.devicePixelRatio || 1;
    var parentW = canvas.parentElement.clientWidth || 320;
    var w = Math.min(parentW, options.maxWidth || 360);
    var h = 110;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    // Compute axis range; cap Infinity at a sensible extension
    var min = ranges[0].from;
    var lastTo = ranges[ranges.length - 1].to;
    var max;
    if (lastTo === Infinity || lastTo == null) {
      var lastSpan = ranges[ranges.length - 1].from - (ranges.length > 1 ? ranges[ranges.length - 2].from : ranges[0].from);
      max = ranges[ranges.length - 1].from + Math.max(lastSpan, ranges[ranges.length - 1].from * 0.2);
    } else {
      max = lastTo;
    }

    var barY = 50, barH = 18, padX = 14;
    var barW = w - padX * 2;

    // Category labels above
    ctx.fillStyle = '#57534E';
    ctx.font = '600 10px Inter, -apple-system, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ranges.forEach(function (r) {
      var to = r.to === Infinity || r.to == null ? max : r.to;
      var midX = padX + ((r.from + to) / 2 - min) / (max - min) * barW;
      ctx.fillText(r.label, midX, 28);
    });

    // Draw colored segments with rounded caps
    var radius = barH / 2;
    ranges.forEach(function (r, i) {
      var to = r.to === Infinity || r.to == null ? max : r.to;
      var x = padX + (r.from - min) / (max - min) * barW;
      var segW = (to - r.from) / (max - min) * barW;
      ctx.fillStyle = r.color;
      ctx.beginPath();
      // Left rounded corner only on first, right rounded only on last
      var l = (i === 0) ? radius : 0;
      var rrr = (i === ranges.length - 1) ? radius : 0;
      ctx.moveTo(x + l, barY);
      ctx.lineTo(x + segW - rrr, barY);
      if (rrr) ctx.arc(x + segW - rrr, barY + radius, radius, -Math.PI / 2, Math.PI / 2);
      else ctx.lineTo(x + segW, barY + barH);
      ctx.lineTo(x + l, barY + barH);
      if (l) ctx.arc(x + l, barY + radius, radius, Math.PI / 2, -Math.PI / 2);
      else ctx.lineTo(x, barY);
      ctx.closePath();
      ctx.fill();
    });

    // Marker
    var v = Math.min(Math.max(value, min), max);
    var mx = padX + (v - min) / (max - min) * barW;

    // Marker line
    ctx.strokeStyle = '#1C1917';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(mx, barY - 4);
    ctx.lineTo(mx, barY + barH + 4);
    ctx.stroke();

    // Marker pointer (downward triangle above bar)
    ctx.fillStyle = '#1C1917';
    ctx.beginPath();
    ctx.moveTo(mx, barY - 4);
    ctx.lineTo(mx - 5, barY - 11);
    ctx.lineTo(mx + 5, barY - 11);
    ctx.closePath();
    ctx.fill();

    // Value label below
    ctx.fillStyle = '#6366F1';
    ctx.font = '800 14px Inter, -apple-system, system-ui, sans-serif';
    ctx.textAlign = 'center';
    var lbl = options.valueLabel != null ? options.valueLabel : value.toFixed(1);
    ctx.fillText(lbl, mx, barY + barH + 24);
  };

  // Donut chart drawing
  window.drawDonut = function (canvas, segments, options) {
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var dpr = window.devicePixelRatio || 1;
    var size = Math.min(canvas.parentElement.clientWidth, 240);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = size + 'px';
    canvas.style.height = size + 'px';
    ctx.scale(dpr, dpr);
    var total = segments.reduce(function (s, x) { return s + x.value; }, 0);
    if (total <= 0) total = 1;
    var cx = size / 2, cy = size / 2;
    var radius = size / 2 - 8, inner = radius * 0.68;
    var start = -Math.PI / 2;
    ctx.clearRect(0, 0, size, size);
    segments.forEach(function (seg) {
      var angle = (seg.value / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, start, start + angle);
      ctx.closePath();
      ctx.fillStyle = seg.color;
      ctx.fill();
      start += angle;
    });
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(cx, cy, inner, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    if (options && options.centerLabel) {
      ctx.fillStyle = '#1C1917';
      ctx.font = '700 14px -apple-system, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(options.centerLabel, cx, cy);
    }
  };
})();

/* ===== MODE TABS (SIP / Lumpsum segmented control) =====
   Markup:
     <div class="mode-tabs" role="tablist" data-mode-tabs="sip">
       <button class="mode-tab" role="tab" data-mode="sip">SIP</button>
       <button class="mode-tab" role="tab" data-mode="lumpsum">Lumpsum</button>
     </div>
   Usage:
     calchubModeTabs(el, function (mode) { ... });   // called immediately + on change
   Rows/fields can auto-show per mode with data-show-for="sip lumpsum".
*/
(function () {
  function apply(root, mode) {
    var scope = root.closest('.calc-layout') || document;
    scope.querySelectorAll('[data-show-for]').forEach(function (el) {
      var modes = el.getAttribute('data-show-for').split(/\s+/);
      el.hidden = modes.indexOf(mode) === -1;
    });
    scope.querySelectorAll('[data-label-for]').forEach(function (el) {
      try {
        var map = JSON.parse(el.getAttribute('data-label-for'));
        if (map[mode]) el.textContent = map[mode];
      } catch (e) {}
    });
  }

  window.calchubModeTabs = function (root, onChange) {
    if (!root) return function () { return null; };
    var current = root.getAttribute('data-mode-tabs') || '';
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[data-mode]'));

    function select(mode, fire) {
      current = mode;
      root.setAttribute('data-mode-tabs', mode);
      tabs.forEach(function (t) {
        t.setAttribute('aria-selected', String(t.getAttribute('data-mode') === mode));
      });
      apply(root, mode);
      if (fire !== false && onChange) onChange(mode);
    }

    tabs.forEach(function (t) {
      t.setAttribute('type', 'button');
      t.addEventListener('click', function () { select(t.getAttribute('data-mode'), true); });
      t.addEventListener('keydown', function (e) {
        var i = tabs.indexOf(t);
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
          next.focus();
          select(next.getAttribute('data-mode'), true);
        }
      });
    });

    select(current || (tabs[0] && tabs[0].getAttribute('data-mode')), true);
    return function () { return current; };
  };
})();
