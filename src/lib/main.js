// Client behaviour: menu, motion (gated by .anim), consent + GA4, events, form validation.
const html = document.documentElement;
const anim = html.classList.contains('anim');

// --- mobile menu
const burger = document.querySelector('.burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  const set = open => { burger.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open); };
  burger.addEventListener('click', () => set(burger.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); burger.focus(); } });
  nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
}

// --- motion
if (anim) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('[data-reveal],[data-letters]').forEach(el => io.observe(el));

  // counters count up from 0
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    cio.unobserve(e.target);
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now(), dur = 1400;
    const step = t => { const p = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 3))); el.textContent = v + suf; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  document.querySelectorAll('[data-count]').forEach(el => { el.textContent = '0' + (el.dataset.suffix || ''); cio.observe(el); });

  // parallax: hero heading drifts at ~0.1x, svg layers by their factor
  const par = [...document.querySelectorAll('[data-parallax]')];
  if (par.length) {
    let ticking = false;
    const run = () => { const y = scrollY; if (y < innerHeight * 1.5) par.forEach(el => { el.style.transform = `translate3d(0, ${(y * +el.dataset.parallax).toFixed(1)}px, 0)`; }); ticking = false; };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
  }

  // pinned panel reveal: --p goes 0 -> 1 while the section scrolls past its sticky stage
  const pins = [...document.querySelectorAll('[data-pin]')];
  if (pins.length) {
    let tick = false;
    const upd = () => { pins.forEach(s => { const r = s.getBoundingClientRect(), span = r.height - innerHeight; s.style.setProperty('--p', Math.min(1, Math.max(0, -r.top / (span * .8))).toFixed(3)); }); tick = false; };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }

  // pill cursor on service cards
  const pill = document.querySelector('.pill');
  if (pill && matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.svc').forEach(card => {
      card.addEventListener('pointerenter', () => pill.classList.add('on'));
      card.addEventListener('pointerleave', () => pill.classList.remove('on'));
      card.addEventListener('pointermove', e => { pill.style.left = e.clientX + 'px'; pill.style.top = e.clientY + 'px'; });
    });
  }
}
// spotlight on brand cards (pure decoration, cheap)
document.querySelectorAll('.brand-grid a').forEach(a => a.addEventListener('pointermove', e => {
  const r = a.getBoundingClientRect(); a.style.setProperty('--x', `${e.clientX - r.left}px`); a.style.setProperty('--y', `${e.clientY - r.top}px`);
}));

// --- consent (AVG: nothing loads before "Accepteren")
const GA = html.dataset.ga;
const KEY = 'ak-consent';
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const save = v => { try { localStorage.setItem(KEY, v); } catch { /* private mode: banner shows again next visit */ } };
let gaLoaded = false;
function loadGA() {
  if (gaLoaded || !/^G-[A-Z0-9]+$/.test(GA || '') || GA === 'G-XXXXXXXXXX') return;
  gaLoaded = true;
  gtag('consent', 'update', { analytics_storage: 'granted' });
  const s = document.createElement('script'); s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${GA}`; document.head.append(s);
  gtag('js', new Date()); gtag('config', GA);
}
const banner = document.querySelector('.cookie');
const choice = read();
if (choice === 'granted') loadGA(); else if (!choice && banner) banner.hidden = false;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-consent]');
  if (b) {
    const v = b.dataset.consent; save(v); banner.hidden = true;
    if (v === 'granted') loadGA(); else if (gaLoaded) gtag('consent', 'update', { analytics_storage: 'denied' });
    return;
  }
  if (e.target.closest('[data-cookie-settings]')) { banner.hidden = false; banner.querySelector('button')?.focus(); return; }
  // events: no personal data, no URL params
  const ev = e.target.closest('[data-ev]');
  if (ev) gtag('event', ev.dataset.ev === 'tel' ? 'click_tel' : ev.dataset.ev === 'wa' ? 'click_whatsapp' : 'switch_language', { page_path: location.pathname });
});
if (document.body.dataset.page === 'bedankt') gtag('event', 'generate_lead', { page_path: location.pathname });

// --- form validation (server side: Cloudflare Pages Function)
const form = document.querySelector('[data-form]');
if (form) {
  const err = JSON.parse(form.dataset.err);
  const postcode = /^[1-9][0-9]{3}\s?[a-z]{2}$/i;
  const checks = {
    name: v => v.trim().length >= 2 || err.name,
    phone: v => !v.trim() || (v.replace(/\D/g, '').length >= 9 && /^[+\d\s()-]+$/.test(v)) || err.phone,
    email: v => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || err.email,
    place: v => { const s = v.trim(); return (/\d/.test(s) ? postcode.test(s) : s.length >= 2) || err.place; },
    model: v => v.trim().length >= 2 || err.model,
    year: v => { const s = v.trim(); if (!s) return true; const n = +s; return (/^\d{4}$/.test(s) && n >= 1950 && n <= new Date().getFullYear() + 1) || err.year; },
  };
  const show = (input, msg) => {
    const out = document.getElementById(input.getAttribute('aria-describedby').split(' ').pop());
    input.setAttribute('aria-invalid', msg ? 'true' : 'false'); out.textContent = msg || '';
  };
  const validate = input => { const r = checks[input.dataset.rule](input.value); show(input, r === true ? '' : r); return r === true; };
  form.querySelectorAll('[data-rule]').forEach(i => i.addEventListener('blur', () => { if (i.value || i.getAttribute('aria-invalid')) validate(i); }));
  form.addEventListener('submit', e => {
    let ok = true, first = null;
    form.querySelectorAll('[data-rule]').forEach(i => { if (!validate(i)) { ok = false; first ||= i; } });
    const tel = form.elements.telefoon, mail = form.elements.email;
    if (!tel.value.trim() && !mail.value.trim()) { show(tel, err.contact); ok = false; first ||= tel; }
    form.querySelector('[data-summary]').textContent = ok ? '' : err.summary;
    if (!ok) { e.preventDefault(); first.focus(); }
  });
}
