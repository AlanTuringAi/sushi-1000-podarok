const form = document.querySelector('#orderForm');
const steps = [...document.querySelectorAll('.form-step')];
const progress = [...document.querySelectorAll('.step')];
let current = 0;

function showStep(index) {
  current = index;
  steps.forEach((step, i) => step.classList.toggle('active', i === index));
  progress.forEach((step, i) => step.classList.toggle('active', i <= index));
}

document.querySelectorAll('[data-next]').forEach((button) => {
  button.addEventListener('click', () => {
    const active = steps[current];
    const required = [...active.querySelectorAll('input, select')];
    const valid = required.every((field) => field.reportValidity());
    if (!valid) return;
    if (current === 1) {
      document.querySelector('#summaryName').textContent = document.querySelector('#name').value;
      document.querySelector('#summaryAddress').textContent = `${document.querySelector('#city').value}, ${document.querySelector('#street').value} ${document.querySelector('#house').value}`;
      document.querySelector('#summaryComment').textContent = document.querySelector('#comment').value || '—';
    }
    showStep(Math.min(current + 1, steps.length - 1));
  });
});

document.querySelectorAll('[data-prev]').forEach((button) => button.addEventListener('click', () => showStep(Math.max(current - 1, 0))));

document.querySelector('#card').addEventListener('input', (event) => {
  event.target.value = event.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const active = steps[current];
  if (![...active.querySelectorAll('input')].every((field) => field.reportValidity())) return;
  document.querySelector('#successName').textContent = document.querySelector('#name').value || 'zákazník';
  steps.forEach((step) => step.style.display = 'none');
  document.querySelector('.success-state').classList.add('visible');
  progress.forEach((step) => step.classList.add('active'));
  form.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

document.querySelector('#resetForm').addEventListener('click', () => {
  form.reset();
  document.querySelector('.success-state').classList.remove('visible');
  steps.forEach((step) => { step.style.display = ''; });
  showStep(0);
});
