/**
 * Takes a website form and emails it to the shop through Fastmail. Used by
 * functions/api/form.js on Cloudflare Pages.
 *
 * Settings, in the Pages project's variables:
 *   FASTMAIL_APP_PASSWORD  secret, a Fastmail app password with SMTP access only
 *   FASTMAIL_USER          optional, the Fastmail login name if it is not the address below
 */
const INBOX = 'contact@stonesthrowknoxville.com';
const MAX_BYTES = 30_000;
const MAX_FIELD = 5_000;
const TIMEOUT_MS = 10_000;

const oneLine = (s, max) => String(s).replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);

const base64 = (text) => {
  let bin = '';
  for (const byte of new TextEncoder().encode(text)) bin += String.fromCharCode(byte);
  return btoa(bin);
};

/** Header text: plain ASCII stays as it is, anything else is encoded in short pieces. */
const header = (text) => {
  if (/^[\x20-\x7e]*$/.test(text)) return text;
  const chars = Array.from(text);
  const words = [];
  for (let i = 0; i < chars.length; i += 10) words.push(`=?UTF-8?B?${base64(chars.slice(i, i + 10).join(''))}?=`);
  return words.join('\r\n ');
};

export const buildMessage = ({ from, to, replyTo, subject, text }) =>
  [
    `From: Stone's Throw website <${from}>`,
    `To: ${to}`,
    `Reply-To: ${replyTo}`,
    `Subject: ${header(subject)}`,
    `Date: ${new Date().toUTCString().replace('GMT', '+0000')}`,
    `Message-ID: <${crypto.randomUUID()}@stonesthrowknoxville.com>`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=utf-8',
    'Content-Transfer-Encoding: base64',
    '',
    // Base64 lines never start with a dot, so the body cannot end the message early.
    base64(text).replace(/.{76}/g, '$&\r\n'),
  ].join('\r\n');

/** A small SMTP conversation over TLS (port 465). `connect` is Cloudflare's socket function. */
export async function sendMail(connect, { user, pass, to, message }) {
  const socket = connect({ hostname: 'smtp.fastmail.com', port: 465 }, { secureTransport: 'on', allowHalfOpen: false });
  const writer = socket.writable.getWriter();
  const reader = socket.readable.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('smtp timeout')), TIMEOUT_MS);
  });

  const expect = async (code, step) => {
    // A reply can span several lines; the last one has a space after the number.
    for (;;) {
      const done = buffer.match(/^(\d{3}) [^\n]*\n/m);
      if (done) {
        buffer = buffer.slice(done.index + done[0].length);
        if (done[1] !== String(code)) throw new Error(`smtp ${step} got ${done[1]}`);
        return;
      }
      const chunk = await Promise.race([reader.read(), timeout]);
      if (chunk.done) throw new Error(`smtp closed at ${step}`);
      buffer += decoder.decode(chunk.value, { stream: true });
    }
  };
  const say = async (line, code, step) => {
    await Promise.race([writer.write(new TextEncoder().encode(line + '\r\n')), timeout]);
    await expect(code, step);
  };

  try {
    await expect(220, 'greeting');
    await say('EHLO stonesthrowknoxville.com', 250, 'hello');
    await say(`AUTH PLAIN ${base64(`\0${user}\0${pass}`)}`, 235, 'login');
    await say(`MAIL FROM:<${INBOX}>`, 250, 'sender');
    await say(`RCPT TO:<${to}>`, 250, 'recipient');
    await say('DATA', 354, 'data');
    await say(`${message}\r\n.`, 250, 'message');
    await say('QUIT', 221, 'goodbye').catch(() => {}); // the mail is already accepted
  } finally {
    clearTimeout(timer);
    await socket.close().catch(() => {});
  }
}

const reply = (request, status, message, step) => {
  if ((request.headers.get('Accept') || '').includes('application/json')) {
    return Response.json(status < 300 ? { ok: true } : { error: message, step }, { status });
  }
  // Without JavaScript the browser lands here, so give it a readable page.
  return new Response(
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Stone's Throw Coffee</title><body style="font-family:sans-serif;max-width:32rem;margin:3rem auto;padding:0 1rem"><p>${message}</p><p><a href="/">Back to the site</a></p></body></html>`,
    { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  );
};

export async function handleForm(request, env, connect) {
  // Only take posts from the site's own pages.
  if (request.headers.get('Origin') !== new URL(request.url).origin) return reply(request, 403, 'That request was not allowed.');
  if (Number(request.headers.get('Content-Length') || 0) > MAX_BYTES) return reply(request, 413, 'That message is too long.');

  let form;
  try {
    form = await request.formData();
  } catch {
    return reply(request, 400, 'We could not read that form.');
  }
  const thanks = 'Thanks! We got it.';
  if (form.get('_gotcha')) return reply(request, 200, thanks); // filled in by bots only

  const email = String(form.get('email') || '').trim();
  if (email.length > 254 || !/^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[a-z]{2,}$/i.test(email)) {
    return reply(request, 400, 'Please enter a valid email address.');
  }
  if (!env.FASTMAIL_APP_PASSWORD) return reply(request, 503, 'Our form is not available right now. Please email ' + INBOX + '.');

  const subject = oneLine(form.get('_subject') || 'Website form', 150);
  const lines = [...form.entries()]
    .filter(([name, value]) => !name.startsWith('_') && typeof value === 'string' && value)
    .slice(0, 12)
    .map(([name, value]) => `${oneLine(name, 40)}: ${value.slice(0, MAX_FIELD)}`);

  try {
    const message = buildMessage({ from: INBOX, to: INBOX, replyTo: email, subject, text: lines.join('\n\n') });
    // App passwords are letters and digits, so any space came in with the paste.
    const pass = env.FASTMAIL_APP_PASSWORD.replace(/\s+/g, '');
    await sendMail(connect, { user: (env.FASTMAIL_USER || INBOX).trim(), pass, to: INBOX, message });
  } catch (error) {
    console.error('form send failed:', error.message); // the step that failed, never what was typed
    // 500, not 502: the edge replaces a 502 with its own bare error page.
    return reply(request, 500, 'Something went wrong. Please email ' + INBOX + '.', String(error.message).slice(0, 80));
  }
  return reply(request, 200, thanks);
}
