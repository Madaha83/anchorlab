// People page: research assistant profiles published from the ANCHOR Lab Space.
// Data comes from /team.json on this site (proxied to the Lab Space), so the page's security policy stays strict.
(function () {
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function label(url) {
    try { var h = new URL(url).hostname.replace(/^www\./, ''); return /linkedin\.com$/.test(h) ? 'LinkedIn' : h; } catch (e) { return 'Link'; }
  }
  function card(p) {
    var a = el('article', 'person' + (p.photo ? '' : ' no-photo'));
    if (p.photo) {
      var img = el('img'); img.src = p.photo; img.alt = p.name; img.width = 480; img.height = 480; img.loading = 'lazy'; img.decoding = 'async'; img.className = 'square';
      a.appendChild(img);
    }
    var d = el('div');
    var h = el('h3', null, p.name);
    if (p.pronouns) { var s = el('span', 'pronouns', ' (' + p.pronouns + ')'); h.appendChild(s); }
    d.appendChild(h);
    if (p.role || p.founding) {
      var r = el('p', 'role', p.role || '');
      if (p.founding) { var f = el('span', 'founding', '\u2605 Founding member'); f.title = 'One of the lab\u2019s first research assistants (Fall 2026)'; r.appendChild(f); }
      d.appendChild(r);
    }
    if (p.bio) d.appendChild(el('p', null, p.bio));
    var links = (p.links || []).filter(function (u) { return /^https:\/\//i.test(u); });
    if (links.length || p.contact) {
      var line = el('p');
      links.forEach(function (u, i) {
        if (i) line.appendChild(document.createTextNode(' · '));
        var l = el('a', null, label(u)); l.href = u; l.rel = 'noopener'; line.appendChild(l);
      });
      if (p.contact) {
        if (links.length) line.appendChild(document.createTextNode(' · '));
        var m = el('a', null, p.contact); m.href = 'mailto:' + p.contact; line.appendChild(m);
      }
      d.appendChild(line);
    }
    a.appendChild(d);
    return a;
  }
  function fill(id, title, list) {
    var box = document.getElementById(id);
    if (!box || !list.length) return;
    box.appendChild(el('h2', 'team-heading', title));
    var grid = el('div', 'team-grid');
    list.forEach(function (p) { grid.appendChild(card(p)); });
    box.appendChild(grid);
    box.hidden = false;
  }
  fetch('/team.json', { headers: { accept: 'application/json' } })
    .then(function (r) { return r.ok ? r.json() : { team: [] }; })
    .then(function (d) {
      var t = (d && d.team) || [];
      fill('team-ras', 'Research assistants', t.filter(function (p) { return !p.alumni; }));
      fill('team-alumni', 'Alumni', t.filter(function (p) { return p.alumni; }));
    })
    .catch(function () {});
})();
