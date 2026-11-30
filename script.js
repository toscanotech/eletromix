const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const modal = document.querySelector('#lead-modal');
const floatButton = document.querySelector('.whatsapp-float');
const primaryWhatsApp = '5584996680649';

function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 55);
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.setAttribute('aria-label', open ? 'Abrir menu' : 'Fechar menu');
  navLinks.classList.toggle('is-open', !open);
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Abrir menu');
  navLinks.classList.remove('is-open');
}));

function openModal() {
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  modal.querySelector('input[name="name"]').focus();
}
function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.querySelectorAll('.open-lead, .whatsapp-float').forEach(button => button.addEventListener('click', openModal));
modal.querySelectorAll('[data-close]').forEach(element => element.addEventListener('click', closeModal));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
});

document.querySelectorAll('.lead-form').forEach(form => form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const service = String(data.get('service') || '').trim();
  const note = String(data.get('note') || '').trim();
  const message = [
    'Olá, Eletromix! Gostaria de solicitar atendimento.',
    '',
    `Nome: ${name}`,
    `Tipo de serviço: ${service}`,
    note ? `Observação: ${note}` : ''
  ].filter(Boolean).join('\n');
  window.open(`https://wa.me/${primaryWhatsApp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  if (modal.classList.contains('is-open')) closeModal();
}));

document.querySelector('#year').textContent = new Date().getFullYear();
