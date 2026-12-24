// Round 2, for ../notes-variations.html. Runs after options.js, on the same
// snapshots. nv=1–5 draws the notes (N2's section), v=1–5 the Variations.
// paper=1 shows the page as it would print, paper=today as it prints now; at2=notes|vars|intro picks where the frame
// starts; open=1 opens the phone's details box; fold=1 folds long variations in any V.
(function () {
  var q = new URLSearchParams(location.search);
  if (!q.has('nv') && !q.has('v') && !q.has('paper')) return;
  var nv = +(q.get('nv') || 1), v = +(q.get('v') || 1), page = location.pathname.split('/').pop().replace('.html', '');
  var CHEV = '<svg class="mn-chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5"/></svg>';
  var art = document.querySelector('.article-content'), root = document.documentElement;
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function plain(s) { return s.replace(/[&<]/g, function (c) { return c === '&' ? '&amp;' : '&lt;'; }); }

  // --- Notes --------------------------------------------------------------
  var notes = document.querySelector('.mn-notes');
  if (notes && nv > 1) {
    var rows = [], group = null;
    var row = function (label, cls) {
      var r = el('div', 'nv-row' + (cls ? ' ' + cls : '')), t = el('div', 'nv-txt');
      if (label) { var l = el('div', 'nv-lab'); l.appendChild(label); r.appendChild(l); } else r.classList.add('nolab');
      r.appendChild(t); rows.push(r); return t;
    };
    // A leading bold phrase ending in a full stop or colon names the note.
    var single = function (from) {
      var s = from.firstElementChild, lab = null;
      if (s && s.tagName === 'STRONG' && from.textContent.trim().indexOf(s.textContent.trim()) === 0 && /[.:]\s*$/.test(s.textContent)) {
        lab = document.createTextNode(nv === 2 ? s.textContent.trim().replace(/[.:]$/, '') : s.textContent.trim()); s.remove();
      }
      var t = row(lab), p = el('p'); while (from.firstChild) p.appendChild(from.firstChild);
      if (p.firstChild && p.firstChild.nodeType === 3) p.firstChild.data = p.firstChild.data.replace(/^\s+/, '');
      t.appendChild(p);
    };
    Array.prototype.slice.call(notes.children).forEach(function (x) {
      if (x.tagName === 'H2') return;
      if (x.tagName === 'H3') { group = row(x, 'group'); return; }
      if (group) { group.appendChild(x); return; }
      if (x.tagName === 'UL') { Array.prototype.slice.call(x.children).forEach(single); x.remove(); return; }
      single(x);
    });
    rows.forEach(function (r) { notes.appendChild(r); });
    notes.classList.add('nv-' + nv);
    if (notes.querySelector('.nv-lab')) notes.classList.add('leads');
    // Items are divs here for the mock; a build keeps the list. Say so to screen readers.
    rows.forEach(function (r) { r.setAttribute('role', 'listitem'); });
  }

  // --- Variations ---------------------------------------------------------
  // They stay in the sidebar. v=1 is today; 2–5 rewrap the same headings and text.
  var slot = document.querySelector('[data-sidebar-slot="variations"]'), vars = [];
  var vh = slot && slot.querySelector('h2'), after = document.querySelector('.mn-notes') || document.querySelector('.mn-end');
  if (vh) {
    var cur = null;
    Array.prototype.slice.call(slot.children).forEach(function (x) {
      if (x === vh) return;
      if (x.tagName === 'H3') { cur = { name: x.childNodes[0].data.trim(), h: x, body: [] }; vars.push(cur); } else if (cur) cur.body.push(x);
    });
  }
  function words(x) { return x.body.reduce(function (n, b) { return n + b.textContent.trim().split(/\s+/).length; }, 0); }
  // Moves everything after the first sentence of p into a new paragraph.
  function afterFirst(p) {
    var w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), t;
    while ((t = w.nextNode())) {
      if (t.parentElement.closest('.pop')) continue;
      var hit = /[.!?](?=\s)/.exec(t.data); if (!hit) continue;
      var r = document.createRange(); r.setStart(t, hit.index + 1); r.setEndAfter(p.lastChild);
      var rest = el('p'); rest.appendChild(r.extractContents()); return rest;
    }
    return null;
  }
  if (vars.length && v > 1) {
    slot.classList.add('v-side', 'vs-' + v);
    if (v === 2 || v === 4) vh.appendChild(el('span', 'v-n', String(vars.length)));
    vars.forEach(function (x) {
      var item = el('div', 'v-item'); item.appendChild(x.h);
      var fold = (v === 5 || q.get('fold')) && words(x) > 35, rest = fold && afterFirst(x.body[0]);
      x.body.forEach(function (n, i) { if (!fold || i === 0) item.appendChild(n); });
      if (fold && (rest || x.body.length > 1)) {
        var d = el('details'); d.appendChild(el('summary', 'mn-ctl', 'How to make it ' + CHEV));
        if (rest) d.appendChild(rest); x.body.slice(1).forEach(function (n) { d.appendChild(n); }); item.appendChild(d);
      }
      slot.appendChild(item);
    });
  }
  // The phone's closed box says what's in it, so nobody has to open it to know.
  var tog = document.querySelector('.recipe-sidebar-toggle > span');
  if (tog && !q.get('paper') && v > 1) {
    var ts0 = document.querySelector('[data-sidebar-slot="to-serve"]');
    tog.innerHTML = '<b>Recipe details</b><small>' + (vars.length ? '<i>Variations:</i> ' + vars.map(function (x) { return plain(x.name); }).join(', ')
      : 'Times' + (ts0 && ts0.children.length ? ', to serve' : '')) + '</small>';
  }
  if (q.get('open')) { var tb = document.querySelector('.recipe-sidebar-toggle'); if (tb && getComputedStyle(tb).display !== 'none') tb.click(); }

  // --- Paper --------------------------------------------------------------
  // What a build would do on beforeprint: put the sidebar's sections back in
  // the article, set the facts under the title, open what's folded.
  function toPaper() {
    root.classList.add('is-print');
    var head = document.getElementById('single_header');
    var f = el('div', 'v-facts');
    document.querySelectorAll('.recipe-meta-row').forEach(function (r) {
      var l = r.querySelector('.recipe-meta-label').textContent.trim(); if (/^(date|updated|source)$/i.test(l)) return;
      f.appendChild(el('span', '', '<b>' + plain(l) + '</b>' + plain(r.querySelector('.recipe-meta-value').textContent.trim())));
    });
    if (f.children.length) head.appendChild(f);
    var ts = document.querySelector('[data-sidebar-slot="to-serve"]');
    if (ts && ts.children.length) { var s = el('section'); while (ts.firstChild) s.appendChild(ts.firstChild); art.insertBefore(s, after); }
    if (vars.length) {
      f.appendChild(el('span', '', '<b>Variations</b>' + vars.map(function (x) { return plain(x.name); }).join(', ')));
      var sec = el('section', 'v-full'), h = el('h2', '', 'Variations'); sec.appendChild(h);
      vars.forEach(function (x) { var c = el('div', 'v-print'); c.appendChild(x.h); x.body.forEach(function (n) { c.appendChild(n); }); sec.appendChild(c); });
      art.insertBefore(sec, after);
    }
    document.querySelectorAll('.mn-line details').forEach(function (d) { d.open = true; });
    document.querySelectorAll('section.rgrid').forEach(function (r) { var b = r; while (b.parentNode && !(b.parentNode.tagName === 'ARTICLE')) b = b.parentNode; b.classList.add('single-related'); });
  }
  if (q.get('paper')) { root.classList.add('paper'); if (q.get('paper') === '1') toPaper(); }

  function start() {
    var at = q.get('at2'); if (!at) return;
    root.style.scrollBehavior = 'auto';
    var t = at === 'notes' ? document.querySelector('.mn-notes') : at === 'vars' ? slot : art, gap = at === 'notes' ? 150 : 14;
    if (at === 'intro') { t = art; gap = 14; }
    if (t) scrollTo(0, t.getBoundingClientRect().top + scrollY - gap);
    root.style.scrollBehavior = '';
  }
  start(); if (document.fonts) document.fonts.ready.then(function () { setTimeout(start, 30); });
})();
