
const root = document.documentElement;
function setLang(l) {
    root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr'; document.getElementById('lang').textContent = l === 'ar' ? 'Français' : 'العربية';
    document.querySelectorAll('option[data-ar]').forEach(o => { o.dataset.fr = o.dataset.fr || o.textContent; o.textContent = l === 'ar' ? o.dataset.ar : o.dataset.fr });
    try { localStorage.setItem('gc-lang', l) } catch (e) { }
}
let saved = 'fr'; try { saved = localStorage.getItem('gc-lang') || 'fr' } catch (e) { }
setLang(saved);
document.getElementById('lang').onclick = () => setLang(root.lang === 'fr' ? 'ar' : 'fr');
document.getElementById('menu').onclick = () => document.querySelector('nav').classList.toggle('open');
function toast() { const t = document.getElementById('toast'); t.style.display = 'block'; clearTimeout(t._h); t._h = setTimeout(() => t.style.display = 'none', 3200) }
document.querySelectorAll('[data-demo]').forEach(e => e.addEventListener(e.tagName === 'FORM' ? 'submit' : 'click', ev => { ev.preventDefault(); toast() }));
const q = document.getElementById('q');
if (q) {
    const sel = ['fp', 'fm', 'fc', 'ff', 'fs'].map(i => document.getElementById(i));
    const run = () => {
        let n = 0; document.querySelectorAll('#list .card').forEach(c => { const ok = c.dataset.n.includes(q.value.toLowerCase()) && sel.every(s => !s.value || c.dataset[s.id].split(' ').includes(s.value)); c.style.display = ok ? '' : 'none'; if (ok) n++ });
        document.getElementById('count').textContent = n; document.getElementById('empty').hidden = n > 0
    };
    [q, ...sel].forEach(e => e.addEventListener('input', run)); run();
}
const G = 'linear-gradient(90deg,#ffffffb0 2px,transparent 2px),linear-gradient(#ffffffb0 2px,transparent 2px),';
document.querySelectorAll('[data-room]').forEach(box => {
    const sw = [...box.querySelectorAll('.sw')], plane = box.querySelector('.plane');
    const pick = b => {
        plane.style.backgroundImage = G + getComputedStyle(b).backgroundImage; box.querySelector('[data-label]').textContent = b.dataset.name;
        const a = box.querySelector('[data-link]'); if (a) a.href = b.dataset.href; sw.forEach(x => x.setAttribute('aria-pressed', x === b))
    };
    sw.forEach(b => b.onclick = () => pick(b)); pick(sw[0])
});
document.querySelectorAll('[data-show]').forEach(sh => {
    const track = sh.querySelector('.track'), slides = [...sh.querySelectorAll('.slide')], dots = [...sh.querySelectorAll('.dot')], pb = sh.querySelector('.pause');
    let i = 0, paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mark = () => { dots.forEach((d, n) => d.setAttribute('aria-current', n === i)); pb.textContent = paused ? '▶' : '❚❚'; pb.setAttribute('aria-label', paused ? 'Lecture' : 'Pause') };
    const go = n => { i = n; track.scrollBy({ left: slides[n].getBoundingClientRect().left - track.getBoundingClientRect().left, behavior: 'smooth' }); mark() };
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.intersectionRatio > .6) { i = slides.indexOf(e.target); mark() } }), { root: track, threshold: .6 }); slides.forEach(x => io.observe(x));
    dots.forEach((d, n) => d.onclick = () => { paused = true; go(n) }); pb.onclick = () => { paused = !paused; mark() };
    track.addEventListener('pointerdown', () => { paused = true; mark() });
    setInterval(() => { const r = sh.getBoundingClientRect(); if (!paused && !document.hidden && sh.offsetParent && r.bottom > 200) go((i + 1) % slides.length) }, 4500); mark()
});
document.querySelectorAll('.calc').forEach(box => {
    const i = box.querySelector('input'), o = box.querySelector('output'); if (!i) return;
    const run = () => o.textContent = Math.ceil(Math.max(0, +i.value || 0) * 1.10 / 0.2025); i.addEventListener('input', run); run()
});
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("whatsapp-cta");
  if (!btn) return;

  const phone = "213659111805"; // À remplacer par le numéro WhatsApp actif
  const isProPage = window.location.pathname.includes("professionnels");
  const defaultMsg = isProPage
    ? "Bonjour Grand Ceram, je suis revendeur/architecte et je souhaite un catalogue ou un devis."
    : "Bonjour Grand Ceram, je souhaite des informations sur vos collections de carreaux.";

  btn.href = `https://wa.me/${phone}?text=${encodeURIComponent(defaultMsg)}`;
});
