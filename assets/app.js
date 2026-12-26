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
  var box = one('#find'), F = all('[data-f]'), hits = one('#hits'), say = one('#say'), nohit = one('#no'), count = one('#lkn'), kept = null, REF = { '영상': '참조→영상', '이미지': '참조→이미지' };
  var norm = function (s) { return s.toLowerCase().replace(/[\s·.\-_]+/g, ''); };
  function match(el, q) { return !q.length || q.every(function (w) { return el.getAttribute('data-s').indexOf(w) >= 0; }); }
  function words() { return box ? box.value.trim().split(/\s+/).map(norm).filter(Boolean) : []; }
  function sel(k) { return F.filter(function (x) { return x.getAttribute('data-f') === k; })[0]; }
  // 고른 값에 맞는 줄만 보인다. 맞는 줄 수를 돌려준다
  function rows(q) {
    var n = 0;
    all('.look tbody tr').forEach(function (r) {
      if (r.classList.contains('ev')) return;
      var ok = match(r, q) && F.every(function (x) { return !x.value || r.getAttribute('data-' + x.getAttribute('data-f')) === x.value; });
      r.hidden = !ok; if (ok) n++;
      var next = r.nextElementSibling; if (next && next.classList.contains('ev')) next.hidden = !ok;
    });
    if (count) count.textContent = n ? n + '줄' + (q.length ? ' (찾은 모델만)' : '') : '맞는 줄이 없습니다';
    return n;
  }
  function run() {
    var q = words(), m = 0, first = null;
    // 찾는 동안에는 고르기 칸을 「모두」로 풀고, 찾기를 지우면 앞에 고른 값으로 되돌린다
    if (q.length && !kept) { kept = F.map(function (x) { return x.value; }); F.forEach(function (x) { x.value = ''; }); }
    if (!q.length && kept) { F.forEach(function (x, i) { x.value = kept[i]; }); kept = null; }
    rows(q);
    all('.board .br, .mix tbody tr').forEach(function (r) { r.hidden = !match(r, q); });
    if (hits) {
      box.closest('.find').classList.toggle('on', q.length > 0);
      all('li', hits).forEach(function (l) { var ok = q.length > 0 && match(l, q); l.hidden = !ok; if (ok) { m++; if (!first && l.hasAttribute('data-t')) first = l.getAttribute('data-slug'); } });
      hits.hidden = !m; nohit.hidden = !q.length || m > 0;
      say.textContent = q.length && m ? '모델 ' + m + '개를 찾았습니다. 아래 그림과 표도 이 모델만 보입니다.' : '';
    }
    var none = one('#nob'); if (none) none.hidden = !m || all('.board .br').some(function (r) { return !r.hidden; });
    follow(first);
  }
  // 고르기: 한 줄도 남지 않으면 방식부터 풀어서 빈 표가 나오지 않게 한다
  function choose(e) {
    var q = words(), k = e.target.getAttribute('data-f'), mode = sel('mode'), kind = sel('kind'), co = sel('co');
    if (rows(q)) return;
    if (k !== 'mode' && REF[kind.value]) { mode.value = REF[kind.value]; if (rows(q)) return; }
    if (k !== 'mode') { mode.value = ''; if (rows(q)) return; }
    if (k !== 'kind') { kind.value = ''; if (rows(q)) return; }
    if (k !== 'co') { co.value = ''; if (rows(q)) return; }
    F.forEach(function (x) { if (x !== e.target) x.value = ''; }); rows(q);
  }
  if (box) { box.addEventListener('input', run); box.addEventListener('search', run); }
  F.forEach(function (x) { x.addEventListener('change', choose); });

  // 공식 문장: 누르면 그 줄 아래에 편다. 그 줄에 적은 숫자를 받치는 문장이 먼저 나온다
  function nums(t) { return (t.match(/\d[\d,.]*/g) || []).map(function (x) { return x.replace(/[,.]/g, ''); }).filter(function (x) { return x.length > 1; }); }
  function label(a, on) { a.setAttribute('aria-expanded', on ? 'true' : 'false'); a.textContent = a.textContent.replace(/ 닫기$/, '') + (on ? ' 닫기' : ''); }
  all('.evb').forEach(function (a) {
    a.setAttribute('role', 'button'); a.setAttribute('aria-expanded', 'false');
    a.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); a.click(); } });
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      var tr = a.closest('tr'), next = tr.nextElementSibling, slug = a.getAttribute('data-slug'), open = next && next.classList.contains('ev') ? next : null;
      all('.evb', tr).forEach(function (x) { label(x, false); });
      if (open) { var same = open.getAttribute('data-slug') === slug; open.remove(); if (same) return; }
      load(slug).then(function (doc) {
        var mode = a.getAttribute('data-m'), out = document.createElement('tr'), td = document.createElement('td'), h = document.createElement('h4'), ul = document.createElement('ul'), L = [], seen = {};
        var text = all('td', tr).map(function (x) { return x.textContent; }).join(' '), want = nums(text); if (/앱[^.]*막/.test(text)) want.push('앱에서 막음');
        out.className = 'ev'; out.setAttribute('data-slug', slug); td.colSpan = 5;
        ['API', '앱'].forEach(function (kind) {
          all('details[data-ch="' + kind + '"]', doc).forEach(function (d) {
            var ch = one('summary', d).firstChild.textContent.trim();
            all('tr[data-e] li', d).forEach(function (l) {
              if ((' ' + l.getAttribute('data-m') + ' ').indexOf(' ' + mode + ' ') < 0 || !one('time', l)) return;
              var name = one('th', l.closest('tr')).textContent, v = one('.v', l).textContent, id = name + kind + v; if (seen[id]) return; seen[id] = 1;
              var c = document.importNode(l, true), k = document.createElement('b'); k.textContent = name + (kind === '앱' ? ' (' + ch.split('(')[0].trim() + ')' : '') + ': '; c.insertBefore(k, c.firstChild);
              L.push({ el: c, m: nums(v).concat(kind === '앱' && /넘기면/.test(name) ? ['앱에서 막음'] : []).filter(function (x) { return want.indexOf(x) >= 0; }) });
            });
          });
        });
        // 줄에 적힌 숫자마다 받치는 문장 하나씩 → 그 숫자가 든 나머지 → 그 밖의 문장
        var A = [], got = {}; L.forEach(function (x) { if (x.m.some(function (w) { return !got[w]; })) { A.push(x); x.m.forEach(function (w) { got[w] = 1; }); } });
        var B = L.filter(function (x) { return A.indexOf(x) < 0 && x.m.length; }), Z = L.filter(function (x) { return !x.m.length; });
        var top = Math.max(6, A.length, Math.min(12, A.length + B.length)); L = A.concat(B, Z); if (L.length - top < 3) top = L.length;
        L.slice(0, top).forEach(function (x) { ul.appendChild(x.el); });
        h.textContent = a.getAttribute('data-name') + ', ' + a.getAttribute('data-mode') + (L.length ? '의 공식 문장 ' + L.length + '개' : ' 방식을 따로 다룬 공식 문장은 찾지 못했습니다');
        td.appendChild(h); if (L.length) td.appendChild(ul);
        if (L.length > top) {
          var de = document.createElement('details'), su = document.createElement('summary'), u2 = document.createElement('ul'); su.textContent = '나머지 ' + (L.length - top) + '개 더 보기';
          L.slice(top).forEach(function (x) { u2.appendChild(x.el); }); de.appendChild(su); de.appendChild(u2); td.appendChild(de);
        }
        var p = document.createElement('p'), more = document.createElement('a'); more.href = a.href; more.textContent = '이 모델의 한도 값 모두 보기'; p.appendChild(more); td.appendChild(p);
        out.appendChild(td); tr.parentNode.insertBefore(out, tr.nextSibling); label(a, true);
        // 휴대폰에서는 화면 아래쪽 바깥에 펴질 수 있다. 첫 문장이 안 보이면 그 자리로 옮긴다
        if (h.getBoundingClientRect().bottom > innerHeight - 90) window.scrollBy(0, h.getBoundingClientRect().top - innerHeight * .4);
      }).catch(function () { location.href = a.href; });
    });
  });

  // 모델별 페이지: 이 자리에서 연다. 「뒤로」를 누르면 보던 자리로 돌아온다
  var panel = one('#panel'), from = null;
  function jump(y) { var h = document.documentElement; h.style.scrollBehavior = 'auto'; window.scrollTo(0, y); h.style.scrollBehavior = ''; }
  function mark(slug) { all('.ml [data-open]').forEach(function (x) { x.setAttribute('aria-expanded', x.getAttribute('data-open') === slug ? 'true' : 'false'); }); }
  function shut() { panel.replaceChildren(); panel.hidden = true; mark(''); }
  function open(slug, hash, how) {
    if (!panel) return go(slug, hash);
    load(slug).then(function (doc) {
      var art = document.importNode(one('article', doc), true), h = one('h1', art), n = document.createElement('h3'), bar = document.createElement('p'), b = document.createElement('button'), up = document.createElement('a');
      n.className = 'h1'; n.id = 'panel-h'; n.tabIndex = -1; n.textContent = h.textContent; h.parentNode.replaceChild(n, h);
      all('a[href]', art).forEach(function (x) { var u = x.getAttribute('href'); if (/^[a-z0-9-]+\.html/.test(u)) { x.href = base + 'models/' + u; x.setAttribute('data-open', u.split('.')[0]); } else if (u.indexOf('../') === 0) x.href = base + u.slice(3); });
      bar.className = 'bar'; b.type = 'button'; b.className = 'pc'; b.textContent = '닫고 보던 자리로'; up.href = '#find'; up.textContent = '모델 이름으로 찾기'; bar.appendChild(b); bar.appendChild(up);
      b.addEventListener('click', function () { if (history.state && history.state.m) history.back(); else { shut(); one('#models').scrollIntoView(); } });
      if (how === 'push') { history.replaceState(Object.assign({}, history.state, { y: window.pageYOffset }), ''); history.pushState({ m: slug }, '', '#m-' + slug); }
      panel.replaceChildren(bar, art); panel.hidden = false; mark(slug);
      n.focus({ preventScroll: true }); jump(panel.getBoundingClientRect().top + window.pageYOffset - 10);
    }).catch(function () { go(slug, hash); });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[data-open]') : null;
    if (!a || !panel || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault(); if (!panel.contains(a)) from = a; open(a.getAttribute('data-open'), a.hash, 'push');
  });
  function hash() { var m = /^#m-([a-z0-9-]+)$/.exec(location.hash); if (m) open(m[1]); return !!m; }
  if (panel) {
    window.addEventListener('popstate', function (e) {
      if (hash()) return;
      if (e.state && typeof e.state.y === 'number') { shut(); jump(e.state.y); if (from) { from.focus({ preventScroll: true }); from = null; } }
    });
    hash();
  }

  // 프롬프트 틀: 고른 모델의 것만 읽는다
  var pick = one('#tpf'), wait = 0;
  function show(slug, quiet) {
    load(slug).then(function (doc) {
      if (pick.value !== slug) return;
      var to = one('#tplbox'); to.replaceChildren.apply(to, all('.tpl', doc).map(function (x) { return document.importNode(x, true); }));
    }).catch(function () { if (!quiet) go(slug, '#x-tpl'); });
  }
  if (pick) pick.addEventListener('change', function () { show(pick.value); });
  function follow(slug) {
    clearTimeout(wait);
    if (pick && slug && slug !== pick.value && location.protocol !== 'file:') wait = setTimeout(function () { pick.value = slug; show(slug, true); }, 500);
  }
  if (F.length) run();
})();
