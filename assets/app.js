(function () {
  'use strict';
  var all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var one = function (s, r) { return (r || document).querySelector(s); };
  var base = document.body.getAttribute('data-base') || '';

  // 모델 페이지를 눌렀을 때만 읽는다. 읽기가 막히면(파일을 더블클릭해 연 경우) 그 페이지로 간다.
  var cache = {};
  function load(slug) {
    if (!cache[slug]) {
      cache[slug] = (location.protocol === 'file:' ? Promise.reject(new Error('file')) : fetch(base + 'models/' + slug + '.html').then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.text();
      })).then(function (t) { return new DOMParser().parseFromString(t, 'text/html'); });
      cache[slug].catch(function () { delete cache[slug]; });
    }
    return cache[slug];
  }
  function go(slug, hash) { location.href = base + 'models/' + slug + '.html' + (hash || ''); }

  if (location.hash === '#x-lim' && one('.lim')) one('.lim').open = true;

  // 복사
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.cp') : null;
    if (!b) return;
    var text = one('pre', b.closest('.tp')).textContent;
    function done() { b.textContent = '복사됨'; b.classList.add('ok'); setTimeout(function () { b.textContent = '복사'; b.classList.remove('ok'); }, 1600); }
    function old() {
      var a = document.createElement('textarea'); a.value = text; a.setAttribute('readonly', ''); a.style.position = 'fixed'; a.style.opacity = '0';
      document.body.appendChild(a); a.select(); var ok = false;
      try { ok = document.execCommand('copy'); } catch (x) { ok = false; }
      a.remove(); b.focus(); if (ok) done(); else b.textContent = '직접 골라 복사';
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, old); else old();
  });

  // 무엇을 함께 넣을지 고르기
  all('.seg').forEach(function (g) {
    var b = all('button', g), board = one('.board');
    function set(i, focus) {
      b.forEach(function (x, j) { x.setAttribute('aria-checked', j === i ? 'true' : 'false'); x.tabIndex = j === i ? 0 : -1; });
      board.setAttribute('data-st', i); if (focus) b[i].focus();
    }
    b.forEach(function (x, i) {
      x.addEventListener('click', function () { set(i); });
      x.addEventListener('keydown', function (e) {
        var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (d) { e.preventDefault(); set((i + d + b.length) % b.length, true); }
      });
    });
    set(0);
  });

  // 찾기 + 표 거르기
  var box = one('#find'), F = all('[data-f]'), hits = one('#hits'), say = one('#say'), count = one('#lkn');
  var norm = function (s) { return s.toLowerCase().replace(/[\s·.\-_]+/g, ''); };
  function match(el, q) { return !q.length || q.every(function (w) { return el.getAttribute('data-s').indexOf(w) >= 0; }); }
  function run() {
    var q = box ? box.value.trim().split(/\s+/).map(norm).filter(Boolean) : [], v = {}, n = 0;
    F.forEach(function (x) { v[x.getAttribute('data-f')] = x.type === 'checkbox' ? (x.checked ? '1' : '') : x.value; x.disabled = q.length > 0; });
    all('.look tbody tr').forEach(function (r) {
      if (r.classList.contains('ev')) return;
      var ok = q.length ? match(r, q) : ['kind', 'co', 'mode', 'main'].every(function (k) { return !v[k] || r.getAttribute('data-' + k) === v[k]; });
      r.hidden = !ok; if (ok) n++;
      var next = r.nextElementSibling; if (next && next.classList.contains('ev')) next.hidden = !ok;
    });
    if (count) count.textContent = n ? n + '줄' + (q.length ? ' (찾은 모델만)' : '') : '맞는 줄이 없습니다';
    all('.board .br, .mix tbody tr').forEach(function (r) { r.hidden = !match(r, q); });
    var none = one('#nob'); if (none) none.hidden = all('.board .br').some(function (r) { return !r.hidden; });
    if (hits) {
      var m = 0; all('li', hits).forEach(function (l) { var ok = q.length > 0 && match(l, q); l.hidden = !ok; if (ok) m++; });
      hits.hidden = !m;
      say.textContent = q.length ? (m ? '모델 ' + m + '개를 찾았습니다. 아래 표도 이 모델만 보입니다.' : '찾는 모델이 없습니다. 회사 이름이나 영문 이름으로도 찾아보세요.') : '';
    }
  }
  if (box) { box.addEventListener('input', run); box.addEventListener('search', run); }
  F.forEach(function (x) { x.addEventListener('change', run); });
  if (F.length) run();

  // 공식 문장: 누르면 그 줄 아래에 편다
  all('.evb').forEach(function (a) {
    a.setAttribute('role', 'button'); a.setAttribute('aria-expanded', 'false');
    a.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); a.click(); } });
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      var tr = a.closest('tr'), next = tr.nextElementSibling, slug = a.getAttribute('data-slug'), open = next && next.classList.contains('ev') ? next : null;
      all('.evb', tr).forEach(function (x) { x.setAttribute('aria-expanded', 'false'); });
      if (open) { var same = open.getAttribute('data-slug') === slug; open.remove(); if (same) return; }
      load(slug).then(function (doc) {
        var mode = a.getAttribute('data-m'), out = document.createElement('tr'), td = document.createElement('td'), h = document.createElement('h4'), ul = document.createElement('ul'), n = 0;
        out.className = 'ev'; out.setAttribute('data-slug', slug); td.colSpan = 5;
        all('details[data-ch="API"]', doc).concat(all('details[data-ch="앱"]', doc)).some(function (d) {
          all('tr[data-e]', d).forEach(function (r) {
            var li = all('li', r).filter(function (l) { return (' ' + l.getAttribute('data-m') + ' ').indexOf(' ' + mode + ' ') >= 0 && one('time', l); });
            li.slice(0, 4).forEach(function (l) { var c = document.importNode(l, true), k = document.createElement('b'); k.textContent = one('th', r).textContent + ': '; c.insertBefore(k, c.firstChild); ul.appendChild(c); n++; });
          });
          return n > 0;
        });
        h.textContent = a.getAttribute('data-name') + ', ' + a.getAttribute('data-mode') + (n ? '의 공식 문장 ' + n + '개' : ' 방식을 따로 다룬 공식 문장은 찾지 못했습니다');
        td.appendChild(h); if (n) td.appendChild(ul);
        var p = document.createElement('p'), more = document.createElement('a'); more.href = a.href; more.textContent = '이 모델의 한도 값 모두 보기'; p.appendChild(more); td.appendChild(p);
        out.appendChild(td); tr.parentNode.insertBefore(out, tr.nextSibling); a.setAttribute('aria-expanded', 'true');
      }).catch(function () { location.href = a.href; });
    });
  });

  // 모델별 페이지: 이 자리에서 연다
  var panel = one('#panel');
  function open(slug, hash, link, quiet) {
    if (!panel) return go(slug, hash);
    load(slug).then(function (doc) {
      var art = document.importNode(one('article', doc), true), h = one('h1', art), n = document.createElement('h3');
      n.className = 'h1'; n.id = 'panel-h'; n.tabIndex = -1; n.textContent = h.textContent; h.parentNode.replaceChild(n, h);
      all('a[href]', art).forEach(function (x) { var u = x.getAttribute('href'); if (/^[a-z0-9-]+\.html/.test(u)) { x.href = base + 'models/' + u; x.setAttribute('data-open', u.split('.')[0]); } else if (u.indexOf('../') === 0) x.href = base + u.slice(3); });
      panel.replaceChildren(art); panel.hidden = false;
      all('[data-open]').forEach(function (x) { if (x.closest('.ml')) x.setAttribute('aria-expanded', x.getAttribute('data-open') === slug ? 'true' : 'false'); });
      if (!quiet) { history.replaceState(null, '', '#m-' + slug); n.focus({ preventScroll: true }); panel.scrollIntoView(); }
    }).catch(function () { go(slug, hash); });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[data-open]') : null;
    if (!a || !panel || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault(); open(a.getAttribute('data-open'), a.hash, a);
  });
  function hash() { var m = /^#m-([a-z0-9-]+)$/.exec(location.hash); if (m && panel) open(m[1]); }
  window.addEventListener('hashchange', hash); hash();

  // 프롬프트 틀: 고른 모델의 것만 읽는다
  var pick = one('#tpf');
  if (pick) pick.addEventListener('change', function () {
    var slug = pick.value, to = one('#tplbox');
    load(slug).then(function (doc) {
      to.replaceChildren.apply(to, all('.tpl', doc).map(function (x) { return document.importNode(x, true); }));
    }).catch(function () { go(slug, '#x-tpl'); });
  });
})();
