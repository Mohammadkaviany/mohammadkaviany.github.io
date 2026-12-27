const root = document.documentElement;
const theme = document.querySelector<HTMLButtonElement>('.theme-toggle');
function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  theme?.setAttribute('aria-label', dark ? 'تغییر به پوسته روشن' : 'تغییر به پوسته تاریک');
}
syncTheme();
theme?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch {}
  syncTheme();
});

const menu = document.querySelector<HTMLButtonElement>('.menu-toggle');
const nav = document.querySelector<HTMLElement>('.main-nav');
function closeMenu() {
  menu?.setAttribute('aria-expanded', 'false');
  nav?.classList.remove('open');
}
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  nav?.classList.toggle('open', open);
});
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
root.classList.add('js');

const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')];
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.main-nav a[data-section]')];
if (sections.length && navLinks.some(a => a.getAttribute('href')?.startsWith('#'))) {
  const update = () => {
    let active = sections[0].id;
    for (const section of sections) if (section.getBoundingClientRect().top <= 130) active = section.id;
    if (active === 'process') active = 'expertise';
    if (active === 'introduction') active = 'about';
    if (active === 'philosophy') active = 'about';
    navLinks.forEach(a => {
      const current = a.dataset.section === active;
      a.classList.toggle('active', current);
      if (current) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

const filter = document.querySelector<HTMLElement>('[data-project-filter]');
const select = filter?.querySelector<HTMLSelectElement>('select');
if (filter && select) {
  filter.hidden = false;
  const apply = () => {
    const cards = [...document.querySelectorAll<HTMLElement>('[data-category]')];
    let count = 0;
    cards.forEach(c => { c.hidden = !!select.value && c.dataset.category !== select.value; if (!c.hidden) count++; });
    const output = filter.querySelector('[data-filter-count]');
    if (output) output.textContent = `${count.toLocaleString('fa-IR')} پروژه`;
  };
  select.addEventListener('change', apply);
  apply();
}
const search = document.querySelector<HTMLElement>('[data-article-search]');
const input = search?.querySelector<HTMLInputElement>('input');
if (search && input) {
  search.hidden = false;
  const normalize = (s: string) => s.toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\u200c\s]+/g, ' ').trim();
  const apply = () => {
    let count = 0;
    document.querySelectorAll<HTMLElement>('[data-article]').forEach(card => {
      card.hidden = !normalize(card.dataset.article || '').includes(normalize(input.value));
      if (!card.hidden) count++;
    });
    const output = search.querySelector('[data-search-count]');
    if (output) output.textContent = `${count.toLocaleString('fa-IR')} یادداشت`;
  };
  input.addEventListener('input', apply);
  apply();
}
