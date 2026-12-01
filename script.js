'use strict';
const root = document.documentElement;
const theme = document.getElementById('theme');
let saved;
try { saved = localStorage.getItem('portfolio-theme'); } catch (_) {}
function setTheme(value) {
  root.dataset.theme = value;
  theme.textContent = value === 'dark' ? '☼' : '☾';
  theme.setAttribute('aria-label', `Switch to ${value === 'dark' ? 'light' : 'dark'} theme`);
}
setTheme(saved === 'light' || saved === 'dark' ? saved : 'dark');
theme.addEventListener('click', () => {
  const value = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(value);
  try { localStorage.setItem('portfolio-theme', value); } catch (_) {}
});
const menu = document.getElementById('menu');
const nav = document.getElementById('navlinks');
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(nav.classList.toggle('open'))));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(b => { b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button)); });
  projects.forEach(p => { p.hidden = button.dataset.filter !== 'all' && !p.dataset.category.split(' ').includes(button.dataset.filter); });
}));
document.getElementById('year').textContent = new Date().getFullYear();
