// Menu mobile
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});

links.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

// Ano atual no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

// Animação suave de entrada ao rolar a página.
// Regra de ouro: conteúdo nunca fica escondido esperando animação.
// Só entra no efeito o que está abaixo da dobra; o que já está
// visível ao abrir a página aparece direto, sem piscar nem sumir.
const revealTargets = document.querySelectorAll('.section, .profile-card');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    // threshold 0: dispara assim que qualquer parte entra na tela.
    // (Com threshold alto, seções mais altas que a tela nunca
    // atingiam a porcentagem exigida e ficavam invisíveis.)
    { threshold: 0, rootMargin: '0px 0px -8% 0px' }
  );

  revealTargets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight && rect.bottom > 0;
    if (alreadyVisible) {
      el.classList.add('visible');
    } else {
      el.classList.add('reveal');
      observer.observe(el);
    }
  });
}
// Sem IntersectionObserver: nenhuma classe é adicionada e tudo fica visível.
