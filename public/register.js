const form = document.getElementById('player-registration');
const village = form?.elements.village;
const streetField = document.getElementById('street-field');
const street = form?.elements.street;
const message = document.getElementById('form-message');

function updateStreet() {
  const show = village?.value === 'Gadelavalasa';
  streetField.hidden = !show;
  street.required = show;
  if (!show) street.value = '';
}

village?.addEventListener('change', updateStreet);
updateStreet();

const endpoint = window.SGCT_CONFIG?.registrationEndpoint || '';
form?.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  if (!endpoint) {
    message.textContent = 'Registration is not connected to the private Registered Players List yet. Your details were not sent or saved.';
    message.classList.add('show');
    return;
  }

  const fields = new FormData(form);
  const data = {
    name: String(fields.get('name') || '').trim(),
    phone: String(fields.get('phone') || '').trim(),
    village: fields.get('village'),
    street_name: fields.get('village') === 'Gadelavalasa' ? fields.get('street') : '',
    payment_option: fields.get('payment_option'),
    website: fields.get('website')
  };
  if (data.website) return;

  const frame = document.createElement('iframe');
  frame.name = `sgct-registration-${Date.now()}`;
  frame.title = 'Registration submission';
  frame.hidden = true;
  document.body.append(frame);
  const post = document.createElement('form');
  post.method = 'POST';
  post.action = endpoint;
  post.target = frame.name;
  post.hidden = true;
  for (const [key, value] of Object.entries(data)) {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = key;
    input.value = String(value ?? '');
    post.append(input);
  }
  document.body.append(post);

  const button = form.querySelector('[type=submit]');
  button.disabled = true;
  button.textContent = 'Saving registration…';
  let finished = false;
  let listener;
  let timeout;
  const done = (ok, text) => {
    if (finished) return;
    finished = true;
    clearTimeout(timeout);
    if (listener) window.removeEventListener('message', listener);
    message.textContent = text;
    message.classList.add('show');
    button.disabled = false;
    button.innerHTML = 'Complete registration <span>→</span>';
    frame.remove();
    post.remove();
    if (ok) form.reset();
    updateStreet();
  };

  listener = event => {
    let host = '';
    try { host = new URL(event.origin).hostname; } catch { return; }
    const trustedGoogleOrigin = host === 'script.google.com' || host.endsWith('.googleusercontent.com');
    if (event.source !== frame.contentWindow || !trustedGoogleOrigin) return;
    const result = event.data;
    if (result?.type !== 'SGCT_REGISTRATION_RESULT') return;
    done(Boolean(result.ok), result.ok
      ? `Registration saved. ID: ${result.registrationId}. Payment status: ${result.paymentStatus}. The organizer will update it to Paid after confirming receipt.`
      : result.message || 'Registration could not be saved. Please try again.');
  };
  window.addEventListener('message', listener);
  timeout = setTimeout(() => done(false, 'We could not confirm the save. Please contact the organizer before submitting again.'), 20000);
  post.submit();
});
