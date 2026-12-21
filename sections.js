const links = [...document.querySelectorAll('.index ol a')];
const headings = links.map(link => document.getElementById(link.hash.slice(1)));
let current;
function markSection() {
  const next = links[headings.findLastIndex(h => h.getBoundingClientRect().top <= 80)];
  if (next === current) return;
  current?.removeAttribute('aria-current');
  next?.setAttribute('aria-current', 'location');
  current = next;
}
addEventListener('scroll', markSection, { passive: true });
addEventListener('resize', markSection);
addEventListener('pageshow', markSection);
markSection();
