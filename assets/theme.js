// Light or dark. Runs before the page is drawn, so the wrong colors never flash.
// Without a choice, or without JavaScript, the page follows the visitor's system.
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  // If the opening picture has not started by now, close the space kept for it.
  setTimeout(() => { if (!document.querySelector('.hero.ready')) root.classList.replace('js', 'plain'); }, 4000);
  const system = matchMedia('(prefers-color-scheme: dark)');
  let choice = null;
  try { choice = localStorage.getItem('theme'); } catch {}
  if (choice === 'light' || choice === 'dark') root.dataset.theme = choice; else choice = null;

  addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme');
    const dark = () => (choice ? choice === 'dark' : system.matches);
    const update = () => {
      button.setAttribute('aria-checked', dark());
      const color = getComputedStyle(root).getPropertyValue('--blue').trim();
      document.querySelectorAll('meta[name="theme-color"]').forEach(m => { m.content = color; });
    };
    button.addEventListener('click', () => {
      choice = dark() ? 'light' : 'dark'; root.dataset.theme = choice;
      try { localStorage.setItem('theme', choice); } catch {}
      update();
    });
    system.addEventListener('change', update);
    button.hidden = false; update();
  });
})();
