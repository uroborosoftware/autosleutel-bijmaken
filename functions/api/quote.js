const fieldLimits = {
  naam: 120,
  telefoon: 40,
  email: 254,
  plaats_postcode: 120,
  merk_model: 160,
  bouwjaar: 4,
  reservesleutel: 9,
  omschrijving: 1500,
};

const postcode = /^[1-9][0-9]{3}\s?[a-zA-Z]{2}$/;
const emailAddress = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function response(status, body, headers = {}) {
  return new Response(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'X-Frame-Options': 'DENY',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      ...headers,
    },
  });
}

export async function onRequestPost({ request, env }) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return response(400, 'Ongeldige aanvraag / Invalid request.');
  }

  if (form.getAll('bedrijf').some(value => value !== '')) {
    return response(303, null, { Location: '/bedankt' });
  }

  const english = form.get('taal') === 'en';
  const invalidMessage = english ? 'Check the form fields.' : 'Controleer de formuliervelden.';
  const fields = {};
  for (const [name, limit] of Object.entries(fieldLimits)) {
    const values = form.getAll(name);
    const value = values[0] ?? '';
    if (values.length > 1 || typeof value !== 'string' || value.length > limit) {
      return response(400, invalidMessage);
    }
    fields[name] = value.trim();
  }

  const { naam, telefoon, email, plaats_postcode, merk_model, bouwjaar, reservesleutel } = fields;
  const validPhone = !telefoon || (/^[+\d\s()-]+$/.test(telefoon) && telefoon.replace(/\D/g, '').length >= 9);
  const validPlace = /\d/.test(plaats_postcode) ? postcode.test(plaats_postcode) : plaats_postcode.length >= 2;
  if (naam.length < 2 || (!telefoon && !email) || !validPhone ||
      (email && !emailAddress.test(email)) || !validPlace || merk_model.length < 2 ||
      (bouwjaar && !/^\d{4}$/.test(bouwjaar)) ||
      (reservesleutel && !['ja', 'nee', 'weet niet'].includes(reservesleutel))) {
    return response(400, invalidMessage);
  }

  const failureMessage = english
    ? 'Your request could not be sent. Please try again later.'
    : 'Uw aanvraag kon niet worden verzonden. Probeer het later opnieuw.';
  const { RESEND_API_KEY, MAIL_TO, MAIL_FROM } = env;
  if (!RESEND_API_KEY || !MAIL_TO || !MAIL_FROM) {
    console.error('Quote form: missing Resend configuration.');
    return response(500, failureMessage);
  }

  const lines = [
    'Taal: ' + (english ? 'EN' : 'NL'),
    'Naam: ' + naam,
    'Telefoon: ' + telefoon,
    'E-mail: ' + email,
    'Plaats of postcode: ' + plaats_postcode,
    'Merk en model: ' + merk_model,
    'Bouwjaar: ' + bouwjaar,
    'Reservesleutel: ' + reservesleutel,
    'Omschrijving: ' + fields.omschrijving,
  ];

  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + RESEND_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: MAIL_FROM,
        to: [MAIL_TO],
        subject: 'Nieuwe prijsopgaveaanvraag | Autosleutel Bijmaken',
        text: lines.join('\n'),
      }),
    });

    if (result.ok) {
      return response(303, null, { Location: english ? '/en/thank-you' : '/bedankt' });
    }
    console.error('Quote form: Resend returned HTTP ' + result.status + '.');
  } catch {
    console.error('Quote form: Resend request failed.');
  }

  return response(502, failureMessage);
}
