import { NextResponse } from 'next/server';
import { sendMail, mailConfigured, MAIL, layout, rows, esc } from '@/lib/mailer';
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
  if (!d.name || !isEmail(d.email) || !isPhone(d.phone)) {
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
    await sendMail({
      to: MAIL.hr,
      replyTo: `${d.name} <${d.email}>`,
      subject: `New job application: ${d.name}`,
      text: `New job application (CV attached)\n\nName: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone}`,
      html: layout('New job application', `<p style="font-size:14px;margin:0 0 16px">The applicant&#39;s CV is attached.</p>${rows([
        ['Name', d.name], ['Email', d.email], ['Phone', d.phone],
      ])}`),
      attachments: [{ filename: safeName, content: buf, contentType: TYPES[ext][0] }],
    });

    const first = esc(d.name.split(' ')[0]);
    await sendMail({
      to: `${d.name} <${d.email}>`,
      subject: 'We received your application | Innovative Work Solutions',
      text: `Hi ${d.name.split(' ')[0]},\n\nThank you for applying to Innovative Work Solutions. We've received your application and CV. Our HR team will review it and contact you if your profile matches an opening.\n\nBest of luck,\nThe Innovative Work Solutions HR team`,
      html: layout(
        `Thank you for applying, ${first}!`,
        `<p style="font-size:15px;line-height:1.6;margin:0 0 14px">We&#39;ve received your application along with your CV.</p>
         <p style="font-size:15px;line-height:1.6;margin:0 0 14px">Our HR team will review it carefully and contact you if your profile matches an opening.</p>
         <p style="font-size:15px;line-height:1.6;margin:0 0 22px">Best of luck,<br><b>The Innovative Work Solutions HR team</b></p>`,
      ),
    });
  } catch (err) {
    console.error('[apply] send failed', err);
    return NextResponse.json({ error: 'We could not submit your application right now. Please try again shortly.' }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
