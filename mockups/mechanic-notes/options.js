// Applies one Mechanic option (?m=1–5) and one Notes option (?n=1–5) to a
// snapshot of a built recipe page, after the site's own scripts have run.
// Option 1 is the page as built. Also: t=dark, at=intro|end (where the frame
// starts), lead=1 (adds the lead phrases below to the notes).
(function () {
  var q = new URLSearchParams(location.search);
  var m = +(q.get('m') || 1), n = +(q.get('n') || 1), lead = q.get('lead') === '1';
  var CHEV = '<svg class="mn-chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5"/></svg>';
  var art = document.querySelector('.article-content');
  var firstIng = art.querySelector('h2[data-ing-heading="true"]');
  // ingredients.js wraps the heading with its menu: the wrapper is the article's child.
  var ingRow = firstIng; while (ingRow.parentNode !== art) ingRow = ingRow.parentNode;
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  // Lead phrases written for this mock (the recipes don't have them yet), and
  // the step each note belongs to, for N4. Matched on the note's own words.
  var LEADS = [
    [/^Salting the sliced onion/, 'Drier onion.', /^Press each ball|^Divide the beef/],
    [/^A burger press/, 'What to press with.', /^Press each ball/],
    [/^Don.t oil the griddle/, 'No oil.', /^Heat a griddle/],
    [/^Fried onion burger/, 'Background.', null],
    [/^Improves overnight/, 'Make ahead.', null],
    [/^Freezes well/, 'Freezing.', null],
    [/^For more flavour, start with a/, 'Poolish.', /^Put the flour, gluten/],
    [/^If the dough isn.t crispy/, 'Soft bottom.', /^Bake on the middle rack/],
    [/^For future pizzas/, 'Next time.', /^Bake on the middle rack/],
    [/^Electric ovens recover/, 'Heat loss.', /^Heat the oven to/],
    [/^Mix and bake immediately/, "Don't wait.", null],
    [/^For gluten-free, use oats/, 'Gluten-free.', null],
    [/^Keeps refrigerated 5 days/, 'Storage.', null],
    [/^Frozen fruit works/, 'Frozen fruit.', null],
    [/^Pork shoulder is more/, 'Pork or beef.', null],
    [/^Oven-roasting the meat/, 'Oven-roasting.', null],
    [/^See also The Aldersons/, '', null]
  ];
  function info(node) {
    var t = node.textContent.trim();
    for (var i = 0; i < LEADS.length; i++) if (LEADS[i][0].test(t)) return LEADS[i];
    return null;
  }

  // --- Mechanic ---------------------------------------------------------
  var mech = art.querySelector('.mechanic-callout');
  var slot = document.querySelector('[data-sidebar-slot="notes"]');
  var hasNotes = slot && slot.children.length > 0;

  function strip(fig) {
    var s = el('div', 'mn-strip'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', fig.getAttribute('aria-label'));
    fig.querySelectorAll('.f-slot, .f-op').forEach(function (x) {
      if (x.classList.contains('f-op')) { s.appendChild(el('span', 'o', x.textContent)); return; }
      var c = el('span', 's'), svg = x.querySelector('svg');
      if (svg) c.appendChild(svg.cloneNode(true));
      var num = x.querySelector('.f-num, .f-qty');
      if (num) c.appendChild(el('b', '', num.textContent));
      c.appendChild(el('i', '', x.querySelector('.f-label').textContent));
      s.appendChild(c);
    });
    return s;
  }

  // Splits a paragraph after its first sentence and returns the rest. Skips
  // glossary popovers, whose text has sentences of its own.
  function splitLead(p) {
    var w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), t;
    while ((t = w.nextNode())) {
      if (t.parentElement.closest('.pop')) continue;
      var hit = /[.!?]["”’)]*(?=\s|$)/.exec(t.data);
      if (!hit) continue;
      var r = document.createRange();
      r.setStart(t, hit.index + hit[0].length); r.setEndAfter(p.lastChild);
      var rest = el('p'); rest.appendChild(r.extractContents());
      rest.normalize();
      if (rest.firstChild && rest.firstChild.nodeType === 3) rest.firstChild.data = rest.firstChild.data.replace(/^\s+/, '');
      return rest.textContent.trim() ? rest : null;
    }
    return null;
  }

  function mechParts() {
    var h2 = mech.querySelector('h2');
    var body = Array.prototype.filter.call(mech.querySelector('.mechanic') ? mech.querySelector('.mechanic').children : mech.children, function (x) { return x !== h2; });
    return { h2: h2, body: body, fig: mech.querySelector('.formula') };
  }
  var row = null;
  function pointer(href, text) {
    if (!row) { row = el('div', 'mn-row'); art.insertBefore(row, (mech && mech.isConnected && art.contains(mech)) ? mech : ingRow); }
    row.appendChild(el('a', 'mn-ctl', text + ' <span aria-hidden="true">↓</span>')).href = href;
  }
  function heading(from, text) {
    var h = from.cloneNode(true); h.removeAttribute('data-sidebar-heading');
    h.childNodes[0].data = text; return h;
  }
  // The last thing in the article is where the method ends.
  var end = el('div', 'mn-end'); art.appendChild(end);

  var line = null;
  if (mech && m === 2) {
    var p2 = mechParts();
    line = el('section', 'mn-line'); line.setAttribute('aria-label', 'Mechanic');
    var cap = line.appendChild(el('div', 'mn-cap', 'Mechanic')); cap.id = 'mechanic'; cap.setAttribute('role', 'heading'); cap.setAttribute('aria-level', '2');
    var first = p2.body[0]; var rest = splitLead(first);
    first.classList.add('mn-lead'); line.appendChild(first);
    if (p2.fig) line.appendChild(strip(p2.fig));
    if (rest || p2.body.length > 1) {
      var d = el('details'); d.appendChild(el('summary', 'mn-ctl', 'Why it works ' + CHEV));
      var r = el('div', 'mn-rest mn-plain'); if (rest) r.appendChild(rest);
      p2.body.slice(1).forEach(function (x) { r.appendChild(x); });
      d.appendChild(r); var foot = el('div', 'mn-foot'); foot.appendChild(d); line.appendChild(foot);
    } else line.classList.add('bare');
    mech.replaceWith(line);
  }
  if (mech && m === 3) {
    var p3 = mechParts();
    var pl = el('section', 'mn-plate'); pl.appendChild(el('div', 'mn-cap', 'Mechanic'));
    var inn = el('div', 'in' + (p3.fig ? ' has-fig' : ''));
    var tx = el('div', 'mn-plain'); p3.body.forEach(function (x) { if (x !== p3.fig) tx.appendChild(x); });
    if (p3.fig) inn.appendChild(p3.fig); inn.appendChild(tx); pl.appendChild(inn); mech.replaceWith(pl);
  }
  if (mech && m === 4) {
    var p4 = mechParts();
    var sec = el('section', 'mn-why'); sec.appendChild(heading(p4.h2, 'Why it works'));
    p4.body.forEach(function (x) { sec.appendChild(x); });
    mech.remove(); art.insertBefore(sec, end);
    pointer('#mechanic', 'Why it works');
  }
  if (mech && m === 5) {
    var p5 = mechParts();
    var pop = el('div', 'mn-pop mn-plain not-prose'); pop.id = 'mn-pop'; pop.setAttribute('popover', ''); pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Mechanic');
    pop.appendChild(el('div', 'hd', '<span class="mn-cap">Mechanic</span><button class="x" popovertarget="mn-pop" popovertargetaction="hide" aria-label="Close">×</button>'));
    p5.body.forEach(function (x) { pop.appendChild(x); });
    var btn = el('button', 'mn-pop-btn', 'Mechanic'); btn.type = 'button'; btn.setAttribute('popovertarget', 'mn-pop');
    firstIng.appendChild(btn); mech.remove(); art.appendChild(pop);
    pop.addEventListener('beforetoggle', function (e) {
      if (e.newState !== 'open' || innerWidth <= 680) return;
      var b = btn.getBoundingClientRect(); pop.style.top = (b.bottom + 8) + 'px'; pop.style.left = Math.max(16, b.right - 400) + 'px';
    });
  }

  // --- Notes ------------------------------------------------------------
  if (hasNotes) {
    var nh = slot.querySelector('h2');
    var body = Array.prototype.filter.call(slot.children, function (x) { return x !== nh; });
    if (lead && n !== 1) body.forEach(function (x) {
      (x.tagName === 'UL' ? Array.prototype.slice.call(x.children) : [x]).forEach(function (it) {
        var i = info(it); if (i && i[1]) it.insertBefore(el('strong', '', i[1] + ' '), it.firstChild);
      });
    });
    // What "4 notes" counts: each list item or loose paragraph, and each ### group as one.
    var count = 0, grouped = false; body.forEach(function (x) {
      if (x.tagName === 'H3') { grouped = true; count++; } else if (!grouped) count += x.tagName === 'UL' ? x.children.length : 1;
    });
    var said = count + (count === 1 ? ' note' : ' notes');
    var into = function (cls) {
      var s = el('section', 'mn-notes ' + (cls || '')); s.appendChild(heading(nh, 'Notes'));
      art.insertBefore(s, end); return s;
    };
    var jump = function () {
      if (line) { var a = el('a', 'mn-ctl mn-jump', said + ' <span aria-hidden="true">↓</span>'); a.href = '#notes'; (line.querySelector('.mn-foot') || line).appendChild(a);
        if (line.classList.contains('bare')) { line.classList.remove('bare'); a.style.position = 'static'; } }
      else pointer('#notes', said);
    };
    if (n === 2) {
      var s2 = into(); body.forEach(function (x) { s2.appendChild(x); }); slot.hidden = true; slot.innerHTML = ''; jump();
    }
    if (n === 3) {
      slot.classList.add('mn-peek');
      var clip = el('div', 'clip'); body.forEach(function (x) { if (x.tagName === 'UL') x.classList.add('notes-list'); clip.appendChild(x); }); slot.appendChild(clip);
      var b3 = el('button', 'mn-ctl', 'Show all ' + said + ' ' + CHEV); b3.type = 'button'; b3.setAttribute('aria-expanded', 'false'); slot.appendChild(b3);
      b3.addEventListener('click', function () { var o = slot.classList.toggle('all'); b3.setAttribute('aria-expanded', o); b3.firstChild.data = (o ? 'Show less ' : 'Show all ' + said + ' '); });
      var home = slot.nextSibling, side = slot.parentNode;
      var place = function () {
        if (innerWidth < 1024) art.insertBefore(slot, end); else side.insertBefore(slot, home);
        slot.classList.remove('short'); if (!slot.classList.contains('all') && clip.scrollHeight <= clip.clientHeight + 4) { slot.classList.add('short'); b3.hidden = true; b3.style.display = 'none'; } else b3.style.display = '';
      };
      place(); addEventListener('resize', place); if (document.fonts) document.fonts.ready.then(place);
    }
    if (n === 4) {
      var last = {}, left = [];
      var steps = Array.prototype.filter.call(art.children, function (x) { return x.tagName === 'P'; });
      body.forEach(function (x) {
        var items = x.tagName === 'UL' ? Array.prototype.slice.call(x.children) : [x], keep = [];
        items.forEach(function (it) {
          var i = info(it), st = i && i[2] && steps.filter(function (s) { return i[2].test(s.textContent.trim()); })[0];
          if (!st) { keep.push(it); return; }
          var d = el('details', 'mn-step'); d.appendChild(el('summary', '', 'Note: ' + i[1].replace(/\.$/, '').toLowerCase() + ' ' + CHEV));
          var p = el('p'); while (it.firstChild) p.appendChild(it.firstChild); d.appendChild(p);
          var k = steps.indexOf(st); (last[k] || st).after(d); last[k] = d; it.remove();
        });
        if (x.tagName !== 'UL' ? keep.length : x.children.length) left.push(x);
      });
      left = left.filter(function (x, i) { return x.tagName !== 'H3' || (left[i + 1] && left[i + 1].tagName !== 'H3'); });
      slot.hidden = true;
      if (left.length) { var s4 = into(); left.forEach(function (x) { s4.appendChild(x); }); }
      slot.innerHTML = '';
    }
    if (n === 5) {
      var s5 = into('mn-topics'), cur = null;
      var topic = function (name) { var d = el('details'); d.appendChild(el('summary', '', name + CHEV)); var b = el('div', 'b'); d.appendChild(b); s5.appendChild(d); return b; };
      body.forEach(function (x) {
        if (x.tagName === 'H3') { cur = topic(x.childNodes[0].data.trim()); return; }
        if (cur) { cur.appendChild(x); return; }
        (x.tagName === 'UL' ? Array.prototype.slice.call(x.children) : [x]).forEach(function (it) {
          var i = info(it), b = topic(i && i[1] ? i[1].replace(/\.$/, '') : 'More'), p = el('p');
          while (it.firstChild) p.appendChild(it.firstChild); b.appendChild(p);
        });
      });
      slot.hidden = true; slot.innerHTML = '';
    }
    // With Notes out of it, the phone box holds the facts, To serve and Variations.
    if (n !== 1) { var tg = document.querySelector('.recipe-sidebar-toggle span'); if (tg) tg.textContent = 'Recipe details'; }
  }

  // --- Behaviour a build would need --------------------------------------
  // A link to something folded opens it; printing opens everything.
  function openTo(id) { var t = id && document.getElementById(id); if (!t) return; var d = t.closest('details') || (line && line.contains(t) && line.querySelector('details')); if (d) d.open = true; }
  addEventListener('hashchange', function () { openTo(location.hash.slice(1)); }); openTo(location.hash.slice(1));
  var shut = [];
  addEventListener('beforeprint', function () { shut = Array.prototype.slice.call(document.querySelectorAll('.mn-line details:not([open]), .mn-step:not([open]), .mn-topics details:not([open])')); shut.forEach(function (d) { d.open = true; }); });
  addEventListener('afterprint', function () { shut.forEach(function (d) { d.open = false; }); });

  // Mock only: links to other pages open in a tab, not in the frame.
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]'); if (!a || a.getAttribute('href').charAt(0) === '#') return;
    e.preventDefault(); if (/^https?:/.test(a.href)) window.open(a.href, '_blank', 'noopener');
  });
  function start() {
    document.documentElement.style.scrollBehavior = 'auto';
    var at = q.get('at'), y = 0;
    if (at === 'intro') y = art.getBoundingClientRect().top + scrollY - 14;
    if (at === 'end') {
      // The last step of the method, wherever the option puts what follows.
      var st = Array.prototype.filter.call(art.children, function (x) { return x.tagName === 'P'; }).pop();
      y = st.getBoundingClientRect().top + scrollY - 60;
    }
    if (at) scrollTo(0, y);
    requestAnimationFrame(function () { document.documentElement.style.scrollBehavior = ''; });
  }
  start(); if (document.fonts) document.fonts.ready.then(start);
})();
