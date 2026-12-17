document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', nav.classList.contains('open'));
    });
  }

  const search = document.querySelector('[data-course-search]');
  const items = [...document.querySelectorAll('[data-course-item]')];
  const empty = document.querySelector('[data-empty]');
  if (search && items.length) {
    search.addEventListener('input', () => {
      const q = search.value.trim().toLocaleLowerCase('pt-BR');
      let visible = 0;
      items.forEach(item => {
        const ok = item.textContent.toLocaleLowerCase('pt-BR').includes(q);
        item.style.display = ok ? '' : 'none';
        if (ok) visible++;
      });
      if (empty) empty.style.display = visible ? 'none' : 'block';
    });
  }

  const top = document.querySelector('.back-top');
  if (top) {
    window.addEventListener('scroll', () => top.classList.toggle('show', window.scrollY > 500), {passive:true});
  }
});