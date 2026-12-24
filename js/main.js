const burger = document.getElementById('burger');
const navMenu = document.getElementById('navMenu');

burger?.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
});

navMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    burger?.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('.faq-trigger').forEach((trigger) => {
  const content = trigger.nextElementSibling;

  trigger.addEventListener('click', () => {
    const isOpen = trigger.getAttribute('aria-expanded') === 'true';

    document.querySelectorAll('.faq-trigger').forEach((other) => {
      if (other !== trigger) {
        other.setAttribute('aria-expanded', 'false');
        other.nextElementSibling.style.height = '';
      }
    });

    trigger.setAttribute('aria-expanded', String(!isOpen));
    content.style.height = isOpen ? '' : content.scrollHeight + 'px';
  });
});

document.getElementById('contactForm')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  form.querySelector('#formSuccess').hidden = false;
  form.reset();
});
