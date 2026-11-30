const leadModal = document.querySelector('#bio-lead-modal');
const openLeadButton = document.querySelector('[data-open-lead]');
const closeLeadButtons = document.querySelectorAll('[data-close-lead]');
const businessWhatsApp = '5584996680649';

function openLeadModal() {
  leadModal.classList.add('is-open');
  leadModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  leadModal.querySelector('input[name="name"]').focus();
}
function closeLeadModal() {
  leadModal.classList.remove('is-open');
  leadModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

openLeadButton.addEventListener('click', openLeadModal);
closeLeadButtons.forEach(button => button.addEventListener('click', closeLeadModal));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && leadModal.classList.contains('is-open')) closeLeadModal();
});
leadModal.querySelector('.bio-lead-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get('name') || '').trim();
  const service = String(data.get('service') || '').trim();
  const note = String(data.get('note') || '').trim();
  const message = [
    'Olá, Eletromix! Gostaria de solicitar um orçamento.',
    '',
    `Nome: ${name}`,
    `Tipo de serviço: ${service}`,
    note ? `Observação: ${note}` : ''
  ].filter(Boolean).join('\n');
  window.open(`https://wa.me/${businessWhatsApp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  closeLeadModal();
});
