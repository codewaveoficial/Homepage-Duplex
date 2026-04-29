const mobileToggle = document.getElementById('mobileToggle');
const mainNav = document.getElementById('mainNav');

mobileToggle?.addEventListener('click', () => {
  mainNav?.classList.toggle('open');
  const expanded = mainNav?.classList.contains('open');
  mobileToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
});

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = contactForm.querySelector('input[name="name"]')?.value.trim();
    const email = contactForm.querySelector('input[name="email"]')?.value.trim();
    const project = contactForm.querySelector('textarea[name="project"]')?.value.trim();

    if (!name || !email) {
      alert('Por favor, preencha seu nome e email para continuar.');
      return;
    }

    const phone = '5511999999999';
    const message = `Olá DuplexSoft!\nMe chamo ${name}.\nEmail: ${email}.\n\nProjeto: ${project || 'Desejo saber mais sobre sua proposta para meu projeto.'}`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
    contactForm.reset();
  });
}

const revealElements = document.querySelectorAll('.reveal, .reveal-card');
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -12% 0px',
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

revealElements.forEach((element, index) => {
  element.style.transitionDelay = `${index * 75}ms`;
  revealObserver.observe(element);
});
