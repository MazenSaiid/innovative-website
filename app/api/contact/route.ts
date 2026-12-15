import { NextResponse } from 'next/server';
import { sendMail, mailConfigured, MAIL, layout, rows, esc } from '@/lib/mailer';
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
  if (!d.name || !isEmail(d.email) || !isPhone(d.phone) || d.message.length < 10) {
    return NextResponse.json({ error: 'Please check the highlighted fields and try again.' }, { status: 422 });
  }

  if (!mailConfigured('marketing')) {
    console.error('[contact] Email is not configured: set SMTP_* and MARKETING_EMAIL environment variables.');
    return NextResponse.json({ error: 'Our form is temporarily unavailable. Please contact us on WhatsApp or try again later.' }, { status: 503 });
  }

  try {
    await sendMail({
      to: MAIL.marketing,
      replyTo: `${d.name} <${d.email}>`,
      subject: `New consultation request: ${d.name}${d.company ? ` (${d.company})` : ''}`,
      text: `New consultation request\n\nName: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone}\nCompany: ${d.company}\nService: ${d.service}\n\nMessage:\n${d.message}`,
      html: layout(
        'New consultation request',
        `<p style="font-size:14px;margin:0 0 16px">A new request was submitted on the website. Reply to this email to answer the client directly.</p>${rows([
          ['Name', d.name], ['Email', d.email], ['Phone', d.phone], ['Company', d.company], ['Service', d.service], ['Message', d.message],
        ])}`,
      ),
    });

    const first = esc(d.name.split(' ')[0]);
    await sendMail({
      to: `${d.name} <${d.email}>`,
      subject: 'We received your request | Innovative Work Solutions',
      text: `Hi ${d.name.split(' ')[0]},\n\nWelcome, and thank you for reaching out to Innovative Work Solutions! We've received your request and a member of our team will contact you shortly.\n\nLet's grow together,\nThe Innovative Work Solutions team`,
      html: layout(
        `Welcome, ${first}!`,
        `<p style="font-size:15px;line-height:1.6;margin:0 0 14px">Thank you for reaching out to <b>Innovative Work Solutions</b>. We&#39;ve received your request${d.service ? ` about <b>${esc(d.service)}</b>` : ''}, and a member of our team will contact you shortly.</p>
         <p style="font-size:15px;line-height:1.6;margin:0 0 14px">In the meantime, feel free to reply to this email with anything else you&#39;d like us to know.</p>
         <p style="font-size:15px;line-height:1.6;margin:0 0 22px">Let&#39;s grow together,<br><b>The Innovative Work Solutions team</b></p>`,
      ),
    });
  } catch (err) {
    console.error('[contact] send failed', err);
    return NextResponse.json({ error: 'We could not send your message right now. Please try again shortly.' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
