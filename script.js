const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
document.documentElement.classList.add('js');

// Mobile menu
const nav = $('nav'), menu = $('#menu');
menu.onclick = () => menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
$$('nav a').forEach(a => a.onclick = () => nav.classList.remove('open'));

// Scroll progress
addEventListener('scroll', () => {
  $('#bar').style.width = scrollY / (document.body.scrollHeight - innerHeight) * 100 + '%';
});

// Scroll reveal and counters
function count(el) {
  const start = performance.now();
  (function step(now) {
    const p = Math.max(0, Math.min((now - start) / 2000, 1));
    el.textContent = Math.round(el.dataset.to * p).toLocaleString('en-IN') + el.dataset.s;
    if (p < 1) requestAnimationFrame(step);
  })(start);
}
const io = new IntersectionObserver(list => list.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('show');
  if (e.target.dataset.to) count(e.target);
  io.unobserve(e.target);
}), { threshold: .15 });
$$('.reveal, [data-to]').forEach(el => io.observe(el));

// 3D tilt
$$('.tilt').forEach(card => {
  card.onpointermove = e => {
    const b = card.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
    card.style.transform = `perspective(800px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`;
  };
  card.onpointerleave = () => card.style.transform = '';
});

// Testimonial slider
let current = 0;
const slides = $$('.slide');
const dots = [...slides].map((_, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', 'Testimonial ' + (i + 1));
  b.onclick = () => go(i);
  $('#dots').append(b);
  return b;
});
function go(i) {
  current = i;
  $('.track').style.transform = `translateX(-${i * 100}%)`;
  dots.forEach((d, k) => d.classList.toggle('on', k === i));
}
go(0);
setInterval(() => { if (!$('.slider').matches(':hover')) go((current + 1) % slides.length); }, 5000);

// Demo appointment form
$('[name=date]').min = new Date().toLocaleDateString('en-CA');
$('#form').onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  $('#status').textContent = `Thank you, ${f.get('name')}. Demo request noted for ${f.get('date')}. No data was sent.`;
  e.target.reset();
};
.website-footer {
    text-align: center;
    padding: 25px 10px;
    background-color: #111827;
    color: white;
    margin-top: 30px;
}

.website-footer p {
    font-size: 14px;
    margin-bottom: 8px;
}

.designer-name {
    color: #60a5fa;
    font-size: 18px;
    font-weight: bold;
    text-decoration: none;
}

.designer-name:hover {
    color: white;
    text-decoration: underline;
}
