import { NextResponse } from 'next/server';
import { sendMail, mailConfigured, MAIL, layout, rows, esc, p, panel, steps, button, url, cairoTime, textFooter, CV_RETENTION } from '@/lib/mailer';
import { rateLimited, clientIp, clean, isEmail, isPhone, oneLine } from '@/lib/guard';

export const runtime = 'nodejs';

const MAX_BYTES = 5 * 1024 * 1024;
const TYPES: Record<string, string[]> = {
  pdf: ['application/pdf'],
  doc: ['application/msword'],
  docx: ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
};

/* Job application form:
   1) emails the application with the CV attached to the HR team (HR_EMAIL)
   2) sends the applicant a confirmation email */
export async function POST(req: Request) {
  let fd: FormData;
  try {
    fd = await req.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
  if (clean(fd.get('website'))) return NextResponse.json({ ok: true });
  if (rateLimited(clientIp(req), 4)) {
    return NextResponse.json({ error: 'Too many requests. Please try again in a few minutes.' }, { status: 429 });
  }

  const d = {
    name: oneLine(clean(fd.get('name'), 120)),
    email: oneLine(clean(fd.get('email'), 254)),
    phone: oneLine(clean(fd.get('phone'), 30)),
  };
  const cv = fd.get('cv');
  // The consent checkbox is required (unticked by default on the form).
  const consent = clean(fd.get('consent')) === 'yes';
  if (!d.name || !isEmail(d.email) || !isPhone(d.phone) || !consent) {
    return NextResponse.json({ error: 'Please check the highlighted fields and try again.' }, { status: 422 });
  }
  if (!(cv instanceof File) || !cv.size) return NextResponse.json({ error: 'Please attach your CV.' }, { status: 422 });
  const ext = cv.name.split('.').pop()?.toLowerCase() || '';
  if (!TYPES[ext] || (cv.type && !TYPES[ext].includes(cv.type) && cv.type !== 'application/octet-stream')) {
    return NextResponse.json({ error: 'Your CV must be a PDF, DOC or DOCX file.' }, { status: 422 });
  }
  if (cv.size > MAX_BYTES) return NextResponse.json({ error: 'Your CV must be smaller than 5 MB.' }, { status: 413 });

  const buf = Buffer.from(await cv.arrayBuffer());
  // Basic content check: PDF starts with %PDF, DOCX is a ZIP (PK), DOC is an OLE file (D0CF11E0).
  const sig = buf.subarray(0, 4).toString('hex');
  const okSig = (ext === 'pdf' && buf.subarray(0, 4).toString() === '%PDF') || (ext === 'docx' && sig.startsWith('504b')) || (ext === 'doc' && sig === 'd0cf11e0');
  if (!okSig) return NextResponse.json({ error: 'Your CV file appears to be damaged or is not a real PDF/Word document.' }, { status: 422 });

  if (!mailConfigured('hr')) {
    console.error('[apply] Email is not configured: set SMTP_* and HR_EMAIL environment variables.');
    return NextResponse.json({ error: 'Applications are temporarily unavailable. Please try again later.' }, { status: 503 });
  }

  const safeName = `CV - ${d.name.replace(/[^\p{L}\p{N} ._-]/gu, '').slice(0, 60)}.${ext}`;
  try {
    const first = d.name.split(' ')[0];
    const sizeKb = Math.max(1, Math.round(cv.size / 1024));

    // 1) To the HR team, with the CV attached
    await sendMail({
      to: MAIL.hr,
      replyTo: `${d.name} <${d.email}>`,
      subject: `New job application: ${d.name}`,
      text: `New job application (${cairoTime()}) - CV attached\n\nName: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone}\nCV: ${safeName} (${sizeKb} KB)\nConsent: agreed that Innovative may use their CV and details to assess the application (Privacy Policy)\n\nReply to this email to answer ${first} directly. Per our Privacy Policy, keep this CV for up to ${CV_RETENTION} after the recruitment decision.`,
      html: layout({
        audience: 'team',
        chip: 'New job application',
        preheader: `${d.name} applied through the Careers page. CV attached.`,
        title: `${esc(d.name)} applied to join our Innovators`,
        body: `${p(`A new application was submitted on the Careers page on <b>${esc(cairoTime())}</b>. The CV is attached to this email.`)}
          <div style="margin:4px 0 14px">${button(`Reply to ${first}`, `mailto:${d.email}?subject=${encodeURIComponent('Your application | Innovative Work Solutions')}`)}${button(`Call ${first}`, `tel:${d.phone.replace(/[^\d+]/g, '')}`, 'secondary')}</div>
          ${panel('Applicant', rows([['Name', d.name], ['Email', d.email], ['Phone', d.phone], ['CV', `${safeName} (${sizeKb} KB, attached)`], ['Consent', 'Agreed that Innovative may use their CV and details to assess the application (Privacy Policy)']]))}
          <div style="margin:0 0 20px;padding:12px 16px;border-radius:12px;background:#fff8e6;border:1px solid #ffe2a3;font-size:13px;line-height:1.55;color:#6b4b00">Per our Privacy Policy, keep this CV for up to <b>${esc(CV_RETENTION)}</b> after the recruitment decision, then delete it.</div>`,
      }),
      attachments: [{ filename: safeName, content: buf, contentType: TYPES[ext][0] }],
    });

    // 2) Confirmation to the applicant
    await sendMail({
      to: `${d.name} <${d.email}>`,
      replyTo: MAIL.hr, // sent from no-reply@, but the applicant's replies reach the HR team
      subject: 'We received your application | Innovative Work Solutions',
      text: `Hi ${first},\n\nThank you for applying to Innovative Work Solutions! We've received your application and CV.\n\nWhat happens next:\n1. Our HR team reviews your CV.\n2. If your profile matches an opening, we contact you to arrange an interview.\n3. We keep your CV for up to ${CV_RETENTION} after the recruitment decision, in line with our Privacy Policy.\n\nBest of luck,\nThe Innovative Work Solutions HR team${textFooter}`,
      html: layout({
        audience: 'client',
        chip: 'Application received',
        preheader: `Thank you for applying, ${first}! Your application and CV have reached our HR team.`,
        title: `Thank you for applying, ${esc(first)}!`,
        body: `${p(`We&#39;ve received your application and CV, and it is now with our <b>HR team</b>. Thank you for your interest in becoming one of our Innovators.`)}
          <div style="font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#0a6afb;margin:22px 0 12px">What happens next</div>
          ${steps([
            ['We review your CV', 'Our HR team reviews every application carefully.'],
            ['We get in touch', 'If your profile matches an opening, we contact you to arrange an interview.'],
            ['Your data stays safe', `We keep your CV for up to ${CV_RETENTION} after the recruitment decision, in line with our Privacy Policy.`],
          ])}
          ${panel('Your application', rows([['Name', d.name], ['Phone', d.phone], ['CV', safeName]]))}
          <div style="margin:6px 0 8px">${button('Life at Innovative', url('/careers'))}${button('Our values', url('/our-values'), 'secondary')}</div>
          ${p(`Best of luck,<br><b style="color:#001c44">The Innovative Work Solutions HR team</b>`)}`,
      }),
    });
  } catch (err) {
    console.error('[apply] send failed', err);
    return NextResponse.json({ error: 'We could not submit your application right now. Please try again shortly.' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
