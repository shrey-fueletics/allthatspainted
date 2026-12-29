// Cloudflare Pages Function: receives the contact form (POST /api/enquiry)
// and emails it to the studio through Resend (https://resend.com).
//
// Settings, set in Cloudflare Pages > Settings > Variables and Secrets:
//   RESEND_API_KEY        (secret, required)  API key from Resend.
//   TURNSTILE_SECRET_KEY  (secret, optional)  Turns on the Cloudflare Turnstile spam check.
//                                             Set it together with PUBLIC_TURNSTILE_SITE_KEY.
//   ENQUIRY_TO            (optional)  Where enquiries go; separate several addresses with commas. Default info@allthatspainted.com.
//   ENQUIRY_FROM          (optional)  Sender. Must be on a domain verified in Resend.
//                                     Default "All that's painted website <enquiries@allthatspainted.com>".

interface Env {
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  ENQUIRY_TO?: string;
  ENQUIRY_FROM?: string;
}

interface Context {
  request: Request;
  env: Env;
}

const DEFAULT_TO = 'info@allthatspainted.com';
const DEFAULT_FROM = "All that's painted website <enquiries@allthatspainted.com>";
const MAX_FILES = 5;
const MAX_TOTAL_BYTES = 15 * 1024 * 1024;

const FIELDS = [
  ['firstName', 'First name', 100],
  ['lastName', 'Last name', 100],
  ['email', 'Email', 200],
  ['phone', 'Phone or WhatsApp', 50],
  ['city', 'City', 100],
  ['kind', 'What they would like', 100],
  ['wallSize', 'Approximate wall size', 100],
  ['timeline', 'When they need it', 100],
  ['requirement', 'Their wall and story', 5000],
] as const;

type FieldName = (typeof FIELDS)[number][0];
const REQUIRED: FieldName[] = ['firstName', 'lastName', 'email', 'requirement'];

class FormError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

export const onRequestPost = async ({ request, env }: Context): Promise<Response> => {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  try {
    let data: FormData;
    try {
      data = await request.formData();
    } catch {
      throw new FormError('The form could not be read. Please try again.');
    }

    // Honeypot: people never see this field, bots tend to fill it in. Pretend it worked.
    if (text(data, 'website')) return reply(wantsJson, true, 'Thank you');

    await checkTurnstile(data, request, env);

    const values = {} as Record<FieldName, string>;
    for (const [name, label, max] of FIELDS) {
      const value = text(data, name);
      if (value.length > max) throw new FormError(`${label} is too long.`);
      values[name] = value;
    }
    for (const name of REQUIRED) {
      if (!values[name]) throw new FormError('Please fill in all the fields marked *.');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      throw new FormError('Please check your email address.');
    }

    const attachments = await readPhotos(data);

    if (!env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not set, so the enquiry could not be sent.');
      throw new FormError('Sorry, the form is not working right now.', 500);
    }

    const name = `${values.firstName} ${values.lastName}`;
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.ENQUIRY_FROM || DEFAULT_FROM,
        to: (env.ENQUIRY_TO || DEFAULT_TO).split(',').map((a) => a.trim()).filter(Boolean),
        reply_to: values.email,
        subject: `New enquiry from ${name}`,
        html: emailHtml(values, attachments.length),
        text: emailText(values, attachments.length),
        attachments,
      }),
    });
    if (!res.ok) {
      console.error('Resend refused the enquiry:', res.status, await res.text());
      throw new FormError('Sorry, your message could not be sent.', 502);
    }

    return reply(wantsJson, true, 'Thank you');
  } catch (err) {
    if (err instanceof FormError) return reply(wantsJson, false, err.message, err.status);
    console.error('Unexpected error handling an enquiry:', err);
    return reply(wantsJson, false, 'Sorry, your message could not be sent.', 500);
  }
};

function text(data: FormData, name: string): string {
  const value = data.get(name);
  return typeof value === 'string' ? value.trim() : '';
}

async function checkTurnstile(data: FormData, request: Request, env: Env): Promise<void> {
  if (!env.TURNSTILE_SECRET_KEY) return;
  const token = text(data, 'cf-turnstile-response');
  if (!token) throw new FormError('Please complete the check above the Send button.');
  const body = new FormData();
  body.append('secret', env.TURNSTILE_SECRET_KEY);
  body.append('response', token);
  const ip = request.headers.get('CF-Connecting-IP');
  if (ip) body.append('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const result = (await res.json().catch(() => ({}))) as { success?: boolean };
  if (!result.success) throw new FormError('The spam check failed. Please reload the page and try again.');
}

async function readPhotos(data: FormData): Promise<{ filename: string; content: string }[]> {
  const files = data.getAll('photos').filter((f): f is File => typeof f !== 'string' && f.size > 0);
  if (files.length > MAX_FILES) throw new FormError(`Please attach at most ${MAX_FILES} photos.`);
  let total = 0;
  const out = [];
  for (const file of files) {
    if (!file.type.startsWith('image/')) throw new FormError('Only photos can be attached.');
    total += file.size;
    if (total > MAX_TOTAL_BYTES) throw new FormError('The photos are too large together. Please keep them under 15 MB in total.');
    const filename = file.name.replace(/[^\w.\- ]+/g, '_').slice(0, 100) || 'photo';
    out.push({ filename, content: toBase64(await file.arrayBuffer()) });
  }
  return out;
}

function toBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function emailHtml(values: Record<FieldName, string>, photoCount: number): string {
  const rows = FIELDS.filter(([name]) => name !== 'requirement')
    .map(([name, label]) => `<tr><th align="left" style="padding:4px 16px 4px 0">${label}</th><td>${escapeHtml(values[name]) || '-'}</td></tr>`)
    .join('');
  const story = escapeHtml(values.requirement).replace(/\n/g, '<br>');
  const photos = photoCount ? `<p>${photoCount} photo${photoCount > 1 ? 's' : ''} attached.</p>` : '';
  return `<div style="font-family:Arial,sans-serif;font-size:14px;color:#3d3d3d">
<p>A new enquiry came in through the website. Reply to this email to answer them directly.</p>
<table>${rows}</table>
<h3 style="margin:20px 0 6px">Their wall and story</h3><p>${story}</p>${photos}</div>`;
}

function emailText(values: Record<FieldName, string>, photoCount: number): string {
  const lines = FIELDS.filter(([name]) => name !== 'requirement').map(([name, label]) => `${label}: ${values[name] || '-'}`);
  return [
    'A new enquiry came in through the website. Reply to this email to answer them directly.',
    '',
    ...lines,
    '',
    'Their wall and story:',
    values.requirement,
    photoCount ? `\n${photoCount} photo(s) attached.` : '',
  ].join('\n');
}

// The page's script asks for JSON. Without JavaScript the browser posts the form
// normally, so answer with a small page instead.
function reply(wantsJson: boolean, ok: boolean, message: string, status = 200): Response {
  if (wantsJson) return Response.json({ ok, message }, { status });
  const body = ok
    ? '<h1>Thank you</h1><p>We have your message and will get back to you soon.</p>'
    : `<h1>Sorry</h1><p>${escapeHtml(message)}</p><p>Please email <a href="mailto:${DEFAULT_TO}">${DEFAULT_TO}</a> or message us on WhatsApp.</p>`;
  return new Response(
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${ok ? 'Thank you' : 'Sorry'} | All that's painted</title><body style="font-family:Arial,sans-serif;max-width:560px;margin:4rem auto;padding:0 1.25rem;color:#3d3d3d;line-height:1.6">${body}<p><a href="/">Back to All that's painted</a></p></body></html>`,
    { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  );
}
