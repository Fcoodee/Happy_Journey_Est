(function () {
  'use strict';
  var C = window.HJ_CONFIG, S = window.HJ_SERVICES, ST = window.HJ_STATUS;
  var page = document.body.getAttribute('data-page') || '';
  var NS = 'http://www.w3.org/2000/svg';

  /* ---------- helpers ---------- */
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'html') n.innerHTML = attrs[k];       // محتوى ثابت من الكود فقط
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function iconHTML(inner) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + inner + '</svg>';
  }
  function norm(s) {
    return String(s || '').replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 0x660; })
      .replace(/[۰-۹]/g, function (d) { return d.charCodeAt(0) - 0x6F0; }).trim();
  }
  var PIN = '<svg viewBox="0 0 96 96" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
    '<g class="bp"><path d="M48 6C30.3 6 16 20.3 16 38c0 22 32 50 32 50s32-28 32-50C80 20.3 65.7 6 48 6z" fill="#F2B33D"/>' +
    '<path d="M34 38l10 10 20-21" stroke="#0F1E33" stroke-width="8"/></g>' +
    '<path d="M6 90C20 80 32 96 48 90S76 84 90 92" stroke="#3DDBB9" stroke-width="5" stroke-dasharray="0.1 9"/></svg>';
  function svcById(id) { for (var i = 0; i < S.length; i++) if (S[i].id === id) return S[i]; return null; }

  /* ---------- header / footer ---------- */
  function mountChrome() {
    var head = document.getElementById('site-head');
    if (head) {
      var links = [['index.html#services', 'الخدمات', 'home'], ['index.html#how', 'كيف تطلب', ''], ['track.html', 'تتبّع طلبك', 'track']];
      var nav = el('nav', { 'class': 'nav', 'aria-label': 'التنقل الرئيسي' });
      links.forEach(function (l) {
        var a = el('a', { href: l[0], text: l[1] });
        if (l[2] && l[2] === page) a.setAttribute('aria-current', 'page');
        nav.appendChild(a);
      });
      nav.appendChild(el('a', { href: 'request.html', 'class': 'btn btn-mint', text: 'اطلب الآن' }));
      var brand = el('a', { href: 'index.html', 'class': 'brand', 'aria-label': 'الرحلة السعيدة — الصفحة الرئيسية',
        html: PIN + '<span><small>مؤسسة</small><b>الرحلة السعيدة</b><small>للخدمات التسويقية</small></span>' });
      var bar = el('div', { 'class': 'wrap bar' }, [brand, nav]);
      head.appendChild(bar);
    }
    var foot = document.getElementById('site-foot');
    if (foot) {
      var left = el('div', {}, [
        el('b', { text: C.nameAr, style: 'font-size:18px' }),
        el('small', { 'class': 'ltr', text: C.nameEn }),
        el('small', { text: 'لسنا جهة حكومية. نتولى إجراءات طلبك ومتابعته نيابةً عنك.' }),
        C.crNumber ? el('small', { text: 'السجل التجاري: ' + C.crNumber }) : null
      ]);
      var tel = el('a', { href: 'tel:+' + C.whatsapp, 'class': 'ltr', text: C.phoneDisplay });
      var wa = el('a', { href: 'https://wa.me/' + C.whatsapp, text: 'واتساب' });
      var links2 = el('div', { 'class': 'links' }, [tel, wa,
        C.email ? el('a', { href: 'mailto:' + C.email, 'class': 'ltr', text: C.email }) : null,
        el('a', { href: 'privacy.html', text: 'سياسة الخصوصية' })]);
      foot.appendChild(el('div', { 'class': 'wrap foot' }, [left, links2]));
    }
  }

  /* ---------- home ---------- */
  function renderServices() {
    var g = document.getElementById('svc-grid'); if (!g) return;
    S.forEach(function (s) {
      var a = el('a', { 'class': 'svc', href: 'request.html?service=' + s.id }, [
        el('div', { 'class': 'ico', html: iconHTML(s.icon) }),
        el('div', {}, [el('h3', { text: s.name }), el('small', { text: s.sub })])
      ]);
      g.appendChild(a);
    });
  }


  /* ---------- carousel ---------- */
  function initCarousel() {
    var root = document.getElementById('car'); if (!root) return;
    var items = [
      ['assets/posters/poster-1.png', 'بوستر: معاملاتك صارت أونلاين. اطلب إنجاز معاملتك من جوالك وتابع حالتها برقم طلبك.'],
      ['assets/posters/poster-2.png', 'بوستر: اختر خدمتك ونحن نتولى الباقي، مع أيقونات الخدمات الحكومية الإحدى عشرة.'],
      ['assets/posters/poster-3.png', 'بوستر: تابع طلبك خطوة بخطوة برقم الطلب HJ-XXXX-XXXX.']
    ];
    var track = el('div', { 'class': 'car-track', tabindex: '0', role: 'group', 'aria-label': 'بوسترات الحملة' });
    var dots = el('div', { 'class': 'car-dots' }), slides = [], dotEls = [], cur = 0;
    items.forEach(function (it, i) {
      var fig = el('figure', { 'class': 'car-slide', role: 'group', 'aria-roledescription': 'شريحة', 'aria-label': (i + 1) + ' من ' + items.length }, [
        el('img', { src: it[0], alt: it[1], loading: i ? 'lazy' : 'eager', width: '1080', height: '1920' })]);
      track.appendChild(fig); slides.push(fig);
      var d = el('button', { type: 'button', 'class': 'car-dot', 'aria-label': 'الانتقال إلى البوستر ' + (i + 1) });
      d.addEventListener('click', function () { go(i); }); dots.appendChild(d); dotEls.push(d);
    });
    function mark(i) { cur = i; dotEls.forEach(function (d, k) { if (k === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); }); }
    function go(i) {
      i = Math.max(0, Math.min(items.length - 1, i));
      var t = slides[i], x = t.offsetLeft - (track.clientWidth - t.clientWidth) / 2;
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      track.scrollTo({ left: x - track.offsetLeft + track.offsetLeft, behavior: reduce ? 'auto' : 'smooth' }); mark(i);
    }
    var prev = el('button', { type: 'button', 'class': 'car-btn', 'aria-label': 'السابق', text: '›' });
    var next = el('button', { type: 'button', 'class': 'car-btn', 'aria-label': 'التالي', text: '‹' });
    prev.addEventListener('click', function () { go(cur - 1); }); next.addEventListener('click', function () { go(cur + 1); });
    track.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') { go(cur + 1); e.preventDefault(); } if (e.key === 'ArrowRight') { go(cur - 1); e.preventDefault(); } });
    var tm; track.addEventListener('scroll', function () {
      clearTimeout(tm); tm = setTimeout(function () {
        var c = track.scrollLeft + track.clientWidth / 2 - 0, best = 0, bd = 1e9;
        slides.forEach(function (s, k) { var m = s.offsetLeft + s.clientWidth / 2 - track.offsetLeft; var d = Math.abs(m - c); if (d < bd) { bd = d; best = k; } });
        mark(best);
      }, 80);
    });
    root.appendChild(track); root.appendChild(el('div', { 'class': 'car-ctl' }, [prev, dots, next])); mark(0);
  }


  /* ---------- رحلة الشعار على الخريطة ---------- */
  function initHeroMap() {
    var svg = document.getElementById('hj-map'); if (!svg) return;
    var pin = document.getElementById('hj-pin'), cities = [].slice.call(svg.querySelectorAll('.hj-city')), legs = [].slice.call(svg.querySelectorAll('.hj-leg'));
    var pts = cities.map(function (c) { var d = c.querySelector('.hj-dot'); return { x: +d.getAttribute('cx'), y: +d.getAttribute('cy') }; });
    function at(p, lift) { pin.setAttribute('transform', 'translate(' + (p.x - 13) + ',' + (p.y - 34 - (lift || 0)) + ')'); }
    function mark(i) { cities.forEach(function (c, k) { c.classList.toggle('on', k === i); }); legs.forEach(function (l, k) { l.classList.toggle('on', k < i); }); }
    var LEG = 1500, STAY = 1100, i = 0, t0 = null, state = 'stay', running = false;
    function ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
    function frame(ts) {
      if (!running) return;
      if (t0 === null) t0 = ts;
      var el = ts - t0;
      if (state === 'stay') {
        if (el >= STAY) { if (i === pts.length - 1) { i = 0; mark(0); at(pts[0]); t0 = ts; return requestAnimationFrame(frame); } state = 'move'; t0 = ts; el = 0; cities.forEach(function (c) { c.classList.remove('on'); }); }
      }
      if (state === 'move') {
        var t = Math.min(1, el / LEG), e = ease(t), a = pts[i], b = pts[i + 1];
        at({ x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e }, Math.sin(Math.PI * t) * 16);
        if (t >= 1) { i++; state = 'stay'; t0 = ts; mark(i); at(pts[i]); }
      }
      requestAnimationFrame(frame);
    }
    function start() { if (running) return; running = true; i = 0; state = 'stay'; t0 = null; at(pts[0]); mark(0); requestAnimationFrame(frame); }
    function stop() { running = false; at(pts[4]); mark(4); }
    /* تفضيل النظام «تقليل الحركة» (يفعّله أندرويد عند «إزالة الرسوم المتحركة» أو توفير الطاقة) */
    var mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;
    var root = document.documentElement, store = null;
    try { store = localStorage.getItem('hj_motion'); } catch (x) {}
    if (store === 'on') root.setAttribute('data-motion', 'on');
    var btn = null;
    function apply() {
      var dm = root.getAttribute('data-motion'), on = dm === 'on' || (dm !== 'off' && !(mq && mq.matches));
      if (on) start(); else stop();
      if (btn) { btn.textContent = on ? 'إيقاف الحركة' : 'تشغيل الحركة'; btn.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    }
    if (mq && (mq.matches || store === 'on')) {
      btn = el('button', { type: 'button', 'class': 'motion-btn' });
      btn.addEventListener('click', function () {
        var on = root.getAttribute('data-motion') === 'on';
        if (mq.matches) { if (on) root.removeAttribute('data-motion'); else root.setAttribute('data-motion', 'on'); }
        else { root.setAttribute('data-motion', on ? 'off' : 'on'); }
        try { localStorage.setItem('hj_motion', root.getAttribute('data-motion') || 'off'); } catch (x) {}
        apply();
      });
      svg.parentNode.insertBefore(btn, svg);
    }
    apply();
  }


  /* ---------- دبوس عند النقر أو اللمس ---------- */
  function initTapPin() {
    var live = 0;
    document.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (live >= 6) return;
      live++;
      var w = el('div', { 'class': 'tap', 'aria-hidden': 'true',
        style: 'left:' + e.clientX + 'px;top:' + e.clientY + 'px',
        html: '<svg viewBox="0 0 26 34" fill="none" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M13 1.5C6.4 1.5 1.5 6.6 1.5 13c0 8.5 11.5 19 11.5 19s11.5-10.5 11.5-19C24.5 6.6 19.6 1.5 13 1.5z" fill="#F2B33D" stroke="#0F1E33" stroke-width="2"/>' +
          '<path d="M8.5 13l3.5 3.5 6-7" stroke="#0F1E33" stroke-width="2.8"/></svg>' });
      document.body.appendChild(w);
      setTimeout(function () { live--; if (w.parentNode) w.parentNode.removeChild(w); }, 1100);
    }, { passive: true });
  }

  /* ---------- request ---------- */
  var ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  function makeCode() {
    var buf = new Uint8Array(8); (window.crypto || window.msCrypto).getRandomValues(buf);
    var s = ''; for (var i = 0; i < 8; i++) s += ALPHA[buf[i] % ALPHA.length];
    return 'HJ-' + s.slice(0, 4) + '-' + s.slice(4);
  }
  function copy(text, btn) {
    function ok() { var t = btn.textContent; btn.textContent = 'تم النسخ'; setTimeout(function () { btn.textContent = t; }, 1600); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, function () { fallback(); });
    else fallback();
    function fallback() {
      var ta = el('textarea', { 'aria-hidden': 'true', style: 'position:fixed;opacity:0' }); ta.value = text;
      document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (e) {} document.body.removeChild(ta);
    }
  }
  function initRequest() {
    var form = document.getElementById('req-form'); if (!form) return;
    var selSvc = document.getElementById('f-service'), selType = document.getElementById('f-type'), extraBox = document.getElementById('extra');
    S.forEach(function (s) { selSvc.appendChild(el('option', { value: s.id, text: s.name })); });
    var q = new URLSearchParams(location.search).get('service');
    if (q && svcById(q)) selSvc.value = q;

    function renderExtras() {
      var s = svcById(selSvc.value);
      selType.innerHTML = ''; s.types.forEach(function (t) { selType.appendChild(el('option', { value: t, text: t })); });
      extraBox.innerHTML = '';
      s.extra.forEach(function (f) {
        var id = 'x-' + f.id, input;
        if (f.type === 'select') {
          input = el('select', { id: id, name: f.id });
          f.options.forEach(function (o) { input.appendChild(el('option', { value: o, text: o })); });
        } else input = el('input', { id: id, name: f.id, type: 'text', autocomplete: 'off' });
        extraBox.appendChild(el('div', { 'class': 'field' }, [el('label', { 'for': id, text: f.label }), input]));
      });
    }
    selSvc.addEventListener('change', renderExtras); renderExtras();

    var err = document.getElementById('f-err'), done = document.getElementById('done');
    form.addEventListener('submit', function (e) {
      e.preventDefault(); err.textContent = '';
      var name = norm(form.elements['name'].value), phone = norm(form.elements['phone'].value).replace(/[\s\-]/g, '');
      if (name.length < 3) { err.textContent = 'اكتب اسمك الكامل.'; form.elements['name'].focus(); return; }
      if (!/^(05\d{8}|9665\d{8}|\+9665\d{8})$/.test(phone)) { err.textContent = 'رقم الجوال غير صحيح. مثال: 05xxxxxxxx'; form.elements['phone'].focus(); return; }
      if (!form.elements['consent'].checked) { err.textContent = 'يلزم الموافقة على استخدام بياناتك لإنجاز الطلب.'; form.elements['consent'].focus(); return; }
      var s = svcById(selSvc.value), code = makeCode();
      var lines = ['السلام عليكم، أرغب بطلب خدمة عبر منصة الرحلة السعيدة.', '',
        'رقم الطلب: ' + code, 'الخدمة: ' + s.name, 'نوع الطلب: ' + selType.value, 'الاسم: ' + name, 'الجوال: ' + phone];
      s.extra.forEach(function (f) { var v = norm(form.elements[f.id].value); if (v) lines.push(f.label + ': ' + v); });
      var note = norm(form.elements['note'].value); if (note) lines.push('ملاحظات: ' + note);
      var msg = lines.join('\n');
      document.getElementById('done-code').textContent = code;
      document.getElementById('done-wa').setAttribute('href', 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(msg));
      document.getElementById('done-track').setAttribute('href', 'track.html?code=' + encodeURIComponent(code));
      document.getElementById('copy-code').onclick = function () { copy(code, this); };
      document.getElementById('copy-msg').onclick = function () { copy(msg, this); };
      form.hidden = true; done.classList.add('show'); done.scrollIntoView({ behavior: 'smooth', block: 'start' });
      try { sessionStorage.setItem('hj_last_code', code); } catch (x) {}
    });
  }

  /* ---------- track ---------- */
  function initTrack() {
    var form = document.getElementById('track-form'); if (!form) return;
    var out = document.getElementById('track-out'), input = document.getElementById('t-code');
    var pre = new URLSearchParams(location.search).get('code'); if (pre) input.value = pre;
    function show(node) { out.innerHTML = ''; out.appendChild(node); }
    function msg(text, cls) { return el('div', { 'class': cls || 'notice', role: 'status', text: text }); }
    function lookup() {
      var code = norm(input.value).toUpperCase().replace(/\s+/g, '');
      if (!/^HJ-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code)) { show(msg('رقم الطلب بصيغة HJ-XXXX-XXXX. تأكد منه وأعد المحاولة.')); return; }
      show(msg('جارٍ البحث…'));
      fetch(C.ordersFile + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (db) {
          var o = db.orders && db.orders[code];
          if (!o) { show(msg('لم نجد طلباً بهذا الرقم بعد. قد لا يكون أُدخل في النظام؛ تواصل معنا عبر واتساب وأرسل رقم طلبك.')); return; }
          var info = ST[o.status] || ST.received, box = el('div', { 'class': 'track', role: 'status' });
          box.appendChild(el('div', { 'class': 'row' }, [el('span', { text: code, 'class': 'ltr' }), el('span', { 'class': 'chip ' + info.cls, text: info.label })]));
          var idx = window.HJ_STEPS.indexOf(o.status), ul = el('ul', { 'class': 'stepper' });
          window.HJ_STEPS.forEach(function (k, i) {
            var cls = (o.status === 'done' || i < idx) ? 'done' : (i === idx ? 'now' : '');
            ul.appendChild(el('li', { 'class': cls }, [el('span', { 'class': 'dot' }), el('span', { text: ST[k].label })]));
          });
          if (idx >= 0) box.appendChild(ul);
          if (o.status === 'awaiting') box.appendChild(msg('نحتاج منك مستندات إضافية. راسلنا على واتساب لإكمالها.', 'notice'));
          if (o.note) box.appendChild(el('p', { text: o.note, 'class': 'notice' }));
          if (o.updated) box.appendChild(el('small', { text: 'آخر تحديث: ' + o.updated, style: 'color:var(--slate)' }));
          show(box);
        }).catch(function () { show(msg('تعذّر تحميل بيانات الطلبات الآن. حاول لاحقاً أو تواصل معنا عبر واتساب.')); });
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); lookup(); });
    if (pre) lookup();
  }

  mountChrome(); renderServices(); initCarousel(); initHeroMap(); initTapPin(); initRequest(); initTrack();
})();
