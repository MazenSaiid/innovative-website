import { NextResponse } from 'next/server';
import { sendMail, mailConfigured, MAIL, layout, rows, esc, p, panel, steps, button, url, cairoTime, textFooter } from '@/lib/mailer';
import { rateLimited, clientIp, clean, isEmail, isPhone, oneLine } from '@/lib/guard';

export const runtime = 'nodejs';

/* Consultation / contact form:
   1) emails the submission to the marketing team (MARKETING_EMAIL)
   2) sends the visitor a friendly confirmation email */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // Bots fill the hidden honeypot field: pretend success, send nothing.
  if (clean(body.website)) return NextResponse.json({ ok: true });

  if (rateLimited(clientIp(req))) {
    return NextResponse.json({ error: 'Too many requests. Please try again in a few minutes.' }, { status: 429 });
  }

  const d = {
    name: oneLine(clean(body.name, 120)),
    email: oneLine(clean(body.email, 254)),
    phone: oneLine(clean(body.phone, 30)),
    company: oneLine(clean(body.company, 160)),
    service: oneLine(clean(body.service, 160)),
    message: clean(body.message, 5000),
  };
  // The consent checkbox is required (unticked by default on the form).
  const consent = body.consent === 'yes';
  if (!d.name || !isEmail(d.email) || !isPhone(d.phone) || d.message.length < 10 || !consent) {
    return NextResponse.json({ error: 'Please check the highlighted fields and try again.' }, { status: 422 });
  }

  if (!mailConfigured('marketing')) {
    console.error('[contact] Email is not configured: set SMTP_* and MARKETING_EMAIL environment variables.');
    return NextResponse.json({ error: 'Our form is temporarily unavailable. Please contact us on WhatsApp or try again later.' }, { status: 503 });
  }

  try {
    const first = d.name.split(' ')[0];
    const details: [string, string][] = [
      ['Name', d.name], ['Company', d.company], ['Email', d.email], ['Phone', d.phone], ['Service', d.service], ['Message', d.message],
    ];
    const consentRow: [string, string] = ['Consent', 'Agreed that Innovative may use these details to contact them about this request (Privacy Policy)'];

    // 1) To the marketing team
    await sendMail({
      to: MAIL.marketing,
      replyTo: `${d.name} <${d.email}>`,
      subject: `New consultation request: ${d.name}${d.company ? ` (${d.company})` : ''}`,
      text: `New consultation request (${cairoTime()})\n\nName: ${d.name}\nCompany: ${d.company}\nEmail: ${d.email}\nPhone: ${d.phone}\nService: ${d.service}\nConsent: ${consentRow[1]}\n\nMessage:\n${d.message}\n\nReply to this email to answer ${first} directly.`,
      html: layout({
        audience: 'team',
        chip: 'New consultation request',
        preheader: `${d.name}${d.company ? ` from ${d.company}` : ''} is interested in ${d.service || 'our services'}.`,
        title: `${esc(d.name)}${d.company ? ` <span style="color:#56657e;font-weight:500">from ${esc(d.company)}</span>` : ''} would like to talk`,
        body: `${p(`A new consultation request was submitted on the website on <b>${esc(cairoTime())}</b>. Simply reply to this email to answer ${esc(first)} directly.`)}
          <div style="margin:4px 0 14px">${button(`Reply to ${first}`, `mailto:${d.email}?subject=${encodeURIComponent('Your consultation request | Innovative Work Solutions')}`)}${button(`Call ${first}`, `tel:${d.phone.replace(/[^\d+]/g, '')}`, 'secondary')}</div>
          ${panel('Request details', rows([...details, consentRow]))}`,
      }),
    });

    // 2) Confirmation to the visitor
    await sendMail({
      to: `${d.name} <${d.email}>`,
      replyTo: MAIL.marketing, // sent from no-reply@, but the visitor's replies reach the marketing team
      subject: 'We received your request | Innovative Work Solutions',
      text: `Hi ${first},\n\nThank you for reaching out to Innovative Work Solutions! We've received your request${d.service ? ` about ${d.service}` : ''} and a member of our team will contact you shortly.\n\nWhat happens next:\n1. Our team reviews your request.\n2. A specialist contacts you by email or phone.\n3. Together we shape the right solution for your business.\n\nYour request:\nName: ${d.name}\nCompany: ${d.company}\nPhone: ${d.phone}\nService: ${d.service}\nMessage: ${d.message}\n\nLet's grow together,\nThe Innovative Work Solutions team${textFooter}`,
      html: layout({
        audience: 'client',
        chip: 'Request received',
        preheader: `Thank you, ${first}! We have received your request and will contact you shortly.`,
        title: `Thank you, ${esc(first)}!`,
        body: `${p(`Thank you for reaching out to <b>Innovative Work Solutions</b>. We&#39;ve received your request${d.service ? ` about <b>${esc(d.service)}</b>` : ''}, and a member of our team will contact you shortly.`)}
          <div style="font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#0a6afb;margin:22px 0 12px">What happens next</div>
          ${steps([
            ['We review your request', 'Our team looks at your goals and the services you are interested in.'],
            ['A specialist contacts you', 'We reach out by email or phone to learn more and answer your questions.'],
            ['We shape your solution', 'Together we design the right outsourcing setup for your business.'],
          ])}
          ${panel('Your request', rows(details.filter(([k]) => k !== 'Email')))}
          ${p('Want to add something? Just reply to this email.')}
          <div style="margin:6px 0 8px">${button('Explore our services', url('/services'))}${button('Visit our website', url(), 'secondary')}</div>
          ${p(`Let&#39;s grow together,<br><b style="color:#001c44">The Innovative Work Solutions team</b>`)}`,
      }),
    });
  } catch (err) {
    console.error('[contact] send failed', err);
    return NextResponse.json({ error: 'We could not send your message right now. Please try again shortly.' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
