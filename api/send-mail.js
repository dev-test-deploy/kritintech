const ALLOWED_ORIGINS = new Set([
  'https://kritintech.com',
  'https://www.kritintech.com',
  'https://kritintech.vercel.app',
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const stripTags = (value = '', maxLength = 2000) =>
  String(value)
    .replace(/<[^>]*>/g, '')
    .trim()
    .slice(0, maxLength);

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const formatValue = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) => stripTags(item, 500)).filter(Boolean).join(', ');
  }
  if (value && typeof value === 'object') {
    return stripTags(JSON.stringify(value), 2000);
  }
  return stripTags(value, 2000);
};

export default async function handler(req, res) {
  const origin = req.headers.origin || '';
  if (ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  let data = req.body;
  if (typeof data === 'string') {
    try {
      data = JSON.parse(data);
    } catch {
      data = null;
    }
  }

  if (!data || typeof data !== 'object' || Array.isArray(data) || Object.keys(data).length === 0) {
    return res.status(400).json({ success: false, message: 'Invalid or empty JSON payload' });
  }

  // Silently accept honeypot submissions without forwarding spam
  if (data.botcheck || data.honeypot) {
    return res.status(200).json({ success: true, transport: 'filtered' });
  }

  const referenceId = stripTags(data.referenceId || `KT-${Date.now()}`, 64);
  const formType = stripTags(data.formType || 'Website Inquiry', 120);
  const subject = stripTags(data.subject || `New Lead Submission (${referenceId}) — KritinTech.com`, 200);
  const rawEmail = stripTags(data.email || '', 254);
  const replyTo = EMAIL_RE.test(rawEmail) ? rawEmail : undefined;
  const name = stripTags(data.name || '', 150);
  const company = stripTags(data.company || '', 150);
  const pageUrl = stripTags(data.pageUrl || 'https://kritintech.com', 500);
  const submittedAt = new Date().toISOString();

  const mailTo = process.env.MAIL_TO || 'sales@kritintech.com';
  const mailFrom = process.env.MAIL_FROM || 'Kritin Tech Website <onboarding@resend.dev>';

  // Structured record in Vercel Runtime Logs so no lead is lost even before an email key is set
  console.info(
    JSON.stringify({
      event: 'kritintech_lead',
      referenceId,
      formType,
      name,
      email: rawEmail,
      company,
      subject,
      pageUrl,
      submittedAt,
    })
  );

  const ignoredKeys = new Set(['csrf_token', 'access_key', 'botcheck', 'honeypot']);
  const rows = [];
  for (const [key, value] of Object.entries(data)) {
    if (ignoredKeys.has(key) || value === undefined || value === null || value === '') continue;
    const label = key
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/[_-]+/g, ' ')
      .replace(/^./, (ch) => ch.toUpperCase());
    rows.push([stripTags(label, 80), formatValue(value)]);
  }

  const textBody = [
    'New website submission received on KritinTech.com:',
    '--------------------------------------------------',
    ...rows.map(([k, v]) => `${k}: ${v}`),
    '--------------------------------------------------',
    `Submitted At (UTC): ${submittedAt}`,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0f172a;">
      <h2 style="margin: 0 0 12px;">${escapeHtml(subject)}</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 640px;">
        ${rows
          .map(
            ([k, v]) =>
              `<tr>
                <td style="padding: 8px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: 600; width: 180px;">${escapeHtml(k)}</td>
                <td style="padding: 8px 12px; border: 1px solid #e2e8f0; white-space: pre-wrap;">${escapeHtml(v)}</td>
              </tr>`
          )
          .join('')}
      </table>
      <p style="color: #64748b; font-size: 12px; margin-top: 16px;">Submitted At (UTC): ${escapeHtml(submittedAt)}</p>
    </div>
  `;

  // 1. Resend (recommended server-side email transport)
  if (process.env.RESEND_API_KEY) {
    try {
      const resendPayload = {
        from: mailFrom,
        to: [mailTo],
        subject,
        text: textBody,
        html: htmlBody,
      };
      if (replyTo) resendPayload.reply_to = replyTo;

      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(resendPayload),
      });

      if (resp.ok) {
        // Optionally send submitter confirmation when Resend uses a verified custom sender domain
        if (
          data.sendAutoReply === true &&
          replyTo &&
          mailFrom.toLowerCase().includes('@kritintech.com')
        ) {
          try {
            await fetch('https://api.resend.com/emails', {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                from: mailFrom,
                to: [replyTo],
                subject: `We received your request (${referenceId}) — Kritin Tech`,
                text: `Hi ${name || 'there'},\n\nThank you for contacting Kritin Tech. We received your request (${referenceId}) and our solutions team will respond within 24 hours.\n\nBest regards,\nKritin Tech\nhttps://kritintech.com`,
              }),
            });
          } catch (confirmErr) {
            console.error('Resend auto-reply failed:', confirmErr?.message || confirmErr);
          }
        }
        return res.status(200).json({ success: true, transport: 'resend', referenceId });
      }
      console.error('Resend API error:', resp.status, await resp.text());
    } catch (err) {
      console.error('Resend request failed:', err?.message || err);
    }
  }

  // 2. Web3Forms (server-side secret key)
  if (process.env.WEB3FORMS_ACCESS_KEY) {
    try {
      const resp = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY,
          from_name: 'Kritin Tech Website',
          subject,
          referenceId,
          formType,
          name,
          email: rawEmail,
          company,
          pageUrl,
          submittedAt,
          message: textBody,
        }),
      });

      if (resp.ok) {
        return res.status(200).json({ success: true, transport: 'web3forms', referenceId });
      }
      console.error('Web3Forms API error:', resp.status, await resp.text());
    } catch (err) {
      console.error('Web3Forms request failed:', err?.message || err);
    }
  }

  // 3. Custom Webhook (Slack / Zapier / n8n / Make)
  if (process.env.LEAD_WEBHOOK_URL) {
    try {
      const resp = await fetch(process.env.LEAD_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          referenceId,
          formType,
          subject,
          name,
          email: rawEmail,
          company,
          pageUrl,
          submittedAt,
          fields: Object.fromEntries(rows),
        }),
      });

      if (resp.ok) {
        return res.status(200).json({ success: true, transport: 'webhook', referenceId });
      }
      console.error('Webhook error:', resp.status);
    } catch (err) {
      console.error('Webhook request failed:', err?.message || err);
    }
  }

  // Recorded in Vercel Runtime Logs even before an email transport key is configured
  return res.status(200).json({
    success: true,
    transport: 'vercel-log',
    referenceId,
    message: 'Submission recorded successfully.',
  });
}
