// Theme toggle (remembers choice)
const root = document.documentElement;
document.querySelector('.theme-toggle').addEventListener('click', () => {
  const dark = root.dataset.theme
    ? root.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});

// Typed command in the terminal
const typed = document.querySelector('.typed');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (typed) {
  const text = typed.dataset.text;
  if (reduce) typed.textContent = text;
  else {
    let i = 0;
    const tick = () => { typed.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(tick, 55); };
    setTimeout(tick, 700);
  }
}

// Reveal sections on scroll
const items = document.querySelectorAll('.card, .timeline > li, .badges li');
if ('IntersectionObserver' in window && !reduce) {
  items.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  items.forEach(el => io.observe(el));
}

// Mark the section being read in the top bar
const nav = document.querySelector('.bar nav');
const links = [...nav.querySelectorAll('a')];
const sections = links.map(a => document.querySelector(a.hash));
let current = -1;
const spy = () => {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  let n = atEnd ? sections.length - 1 : sections.findLastIndex(s => s.getBoundingClientRect().top <= innerHeight * 0.35);
  if (n < 0) n = 0;
  if (n === current) return;
  current = n;
  links.forEach((a, i) => { if (i === n) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  // Keep it visible when the bar scrolls sideways (phones)
  nav.scrollTo({ left: links[n].offsetLeft - nav.offsetLeft - 40 });
};
addEventListener('scroll', spy, { passive: true });
addEventListener('resize', spy);
spy();

document.getElementById('year').textContent = new Date().getFullYear();
