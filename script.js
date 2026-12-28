// Theme toggle (remembers choice). Dark is the default, like the app
const root = document.documentElement;
document.querySelector('.theme-toggle').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});

// Mark the section being read in the top bar
const nav = document.querySelector('.bar nav');
const links = [...nav.querySelectorAll('a')];
const sections = links.map(a => document.querySelector(a.hash));
let current = -1; // -1: the intro, no section yet
const spy = () => {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const n = atEnd ? sections.length - 1 : sections.findLastIndex(s => s.getBoundingClientRect().top <= innerHeight * 0.35);
  if (n === current) return;
  current = n;
  links.forEach((a, i) => { if (i === n) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  // Keep it visible when the bar scrolls sideways (phones)
  if (n < 0) return;
  nav.scrollTo({ left: links[n].offsetLeft - nav.offsetLeft - 40 });
};
addEventListener('scroll', spy, { passive: true });
addEventListener('resize', spy);
spy();

// Resume ticket: pick the language and print it again
const recibo = document.getElementById('resume');
const papel = recibo.querySelector('.papel');
const imprimir = () => { papel.classList.remove('sale'); void papel.offsetWidth; papel.classList.add('sale'); };
recibo.addEventListener('toggle', () => { if (recibo.open) imprimir(); spy(); });
recibo.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => {
  const file = `resume/Adriel-Silva-Resume-${b.dataset.lang}`;
  recibo.querySelectorAll('[data-lang]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  recibo.querySelectorAll('[data-pdf]').forEach(a => { a.href = `${file}.pdf`; });
  const img = papel.querySelector('img');
  img.src = `${file}.webp`;
  img.alt = `Resume of Adriel Silva in ${b.dataset.lang === 'ES' ? 'Spanish' : 'English'}. Opens the PDF.`;
  imprimir();
}));
// Links to #resume open the ticket too
const openResume = () => { if (location.hash === '#resume') { recibo.open = true; recibo.scrollIntoView(); } };
document.querySelectorAll('a[href="#resume"]').forEach(a => a.addEventListener('click', () => { recibo.open = true; }));
addEventListener('hashchange', openResume);
openResume();

document.getElementById('year').textContent = new Date().getFullYear();
