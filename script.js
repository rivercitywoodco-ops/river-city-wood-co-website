document.getElementById('year').textContent = new Date().getFullYear();

const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');
navToggle.addEventListener('click', () => siteNav.classList.toggle('open'));
siteNav.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => siteNav.classList.remove('open'))
);

const form = document.getElementById('quoteForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  status.textContent = 'Sending...';
  status.className = 'form-status';

  const accessKey = form.access_key.value;
  if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
    status.textContent = 'Form not yet connected — add your Web3Forms access key in index.html.';
    status.className = 'form-status error';
    return;
  }

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    const data = await res.json();
    if (data.success) {
      status.textContent = "Thanks! Your request has been sent — we'll be in touch soon.";
      status.className = 'form-status success';
      form.reset();
    } else {
      throw new Error(data.message || 'Submission failed');
    }
  } catch (err) {
    status.textContent = 'Something went wrong. Please call or email us directly.';
    status.className = 'form-status error';
  }
});
