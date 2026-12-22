// Paste your Apps Script web app URL between the quotes
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwEYTcVSgkId6d0fNGKsUNn88xlUmMJjizEB71fu0gx6Zj1l84e-HqIr4zBpgRBSAJRHA/exec';

const form = document.getElementById('contact-form');
if (form) {
  const status = document.getElementById('status');
  const button = form.querySelector('button');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!SCRIPT_URL.startsWith('https://')) {
      status.textContent = 'The form is not connected yet.';
      return;
    }
    button.disabled = true;
    status.textContent = 'Sending…';
    try {
      await fetch(SCRIPT_URL, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(new FormData(form)) });
      status.textContent = 'Message sent. Thank you!';
      form.reset();
    } catch {
      status.textContent = 'Could not send. Check your internet and try again.';
    }
    button.disabled = false;
  });
}
