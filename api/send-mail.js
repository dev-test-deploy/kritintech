const ALLOWED_ORIGINS = new Set([
  'https://kritintech.com',
  'https://www.kritintech.com',
  'https://kritintech.vercel.app',
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_RECIPIENTS = ['sales@kritintech.com', 'ops@kritintech.com'];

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

const escapeIcsText = (value = '') =>
  String(value)
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');

const formatValue = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) => stripTags(item, 500)).filter(Boolean).join(', ');
  }
  if (value && typeof value === 'object') {
    return stripTags(JSON.stringify(value), 2000);
  }
  return stripTags(value, 2000);
};

const parseRecipients = (raw) => {
  const parsed = String(raw || '')
    .split(/[;,]/)
    .map((item) => item.trim())
    .filter((item) => EMAIL_RE.test(item));
  return parsed.length > 0 ? Array.from(new Set(parsed)) : DEFAULT_RECIPIENTS;
};

const formatUtcIcsDate = (date) =>
  date
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');

const parseSlotHour24 = (slot = '11:00 AM') => {
  const match = String(slot).match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return { hour: 11, minute: 0 };
  let hour = parseInt(match[1], 10);
  const minute = parseInt(match[2], 10);
  const meridiem = match[3].toUpperCase();
  if (meridiem === 'PM' && hour !== 12) hour += 12;
  if (meridiem === 'AM' && hour === 12) hour = 0;
  return { hour, minute };
};

const addBusinessDays = (startDate, daysToAdd) => {
  const d = new Date(startDate.getTime());
  let added = 0;
  while (added < daysToAdd) {
    d.setUTCDate(d.getUTCDate() + 1);
    const day = d.getUTCDay();
    if (day !== 0 && day !== 6) added++;
  }
  return d;
};

const buildCalendarInvite = ({ referenceId, callBooking, name, replyTo, mailToList }) => {
  if (!callBooking || typeof callBooking !== 'object') return null;

  const selectedDay = stripTags(callBooking.selectedDay || 'Tomorrow', 40);
  const selectedSlot = stripTags(callBooking.selectedSlot || '11:00 AM', 40);
  const { hour, minute } = parseSlotHour24(selectedSlot);

  const now = new Date();
  let targetDate;
  if (/next\s*week/i.test(selectedDay)) {
    // Next Monday
    const d = new Date(now.getTime());
    const daysUntilMonday = ((8 - d.getUTCDay()) % 7) || 7;
    d.setUTCDate(d.getUTCDate() + daysUntilMonday);
    targetDate = d;
  } else if (/this\s*week/i.test(selectedDay)) {
    targetDate = addBusinessDays(now, 2);
  } else {
    targetDate = addBusinessDays(now, 1);
  }

  // Approximate America/Los_Angeles offset (PST = UTC-8, PDT = UTC-7 Mar–Nov)
  const month = targetDate.getUTCMonth(); // 0-indexed
  const ptOffsetHours = month >= 2 && month <= 10 ? 7 : 8;
  const startUtc = new Date(
    Date.UTC(
      targetDate.getUTCFullYear(),
      targetDate.getUTCMonth(),
      targetDate.getUTCDate(),
      hour + ptOffsetHours,
      minute,
      0
    )
  );
  const endUtc = new Date(startUtc.getTime() + 30 * 60 * 1000);

  const attendeeEmails = Array.from(
    new Set([...mailToList, ...(replyTo ? [replyTo] : [])])
  );

  const description = [
    `Reference ID: ${referenceId}`,
    `Requested by: ${name || 'Website Visitor'}${replyTo ? ` (${replyTo})` : ''}`,
    `Preferred Window: ${selectedDay} around ${selectedSlot} (Pacific Time)`,
    'Direct meeting link will be confirmed by our principal architect.',
    'Website: https://kritintech.com',
  ].join('\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kritin Tech//Architecture Call Scheduler//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:REQUEST',
    'BEGIN:VEVENT',
    `UID:${referenceId}@kritintech.com`,
    `DTSTAMP:${formatUtcIcsDate(now)}`,
    `DTSTART:${formatUtcIcsDate(startUtc)}`,
    `DTEND:${formatUtcIcsDate(endUtc)}`,
    `SUMMARY:${escapeIcsText(`Kritin Tech — 30-Min Architecture Call (${name || 'Inquiry'})`)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    'LOCATION:Video Call (Link sent by Kritin Tech)',
    'ORGANIZER;CN=Kritin Tech:mailto:sales@kritintech.com',
    ...attendeeEmails.map(
      (email) => `ATTENDEE;CUTYPE=INDIVIDUAL;ROLE=REQ-PARTICIPANT;RSVP=TRUE:mailto:${email}`
    ),
    'STATUS:CONFIRMED',
    'SEQUENCE:0',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const icsContent = `${lines.join('\r\n')}\r\n`;
  return {
    filename: 'kritin-architecture-call.ics',
    content: Buffer.from(icsContent, 'utf8').toString('base64'),
    content_type: 'text/calendar; method=REQUEST',
  };
};

let schemaInitialized = false;

const saveLeadToPostgres = async ({
  referenceId,
  formType,
  name,
  email,
  company,
  phone,
  subject,
  pageUrl,
  payload,
  recipients,
  emailTransport,
}) => {
  const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!connectionString) return false;

  try {
    const { neon } = await import('@neondatabase/serverless');
    const sql = neon(connectionString);

    if (!schemaInitialized) {
      await sql`
        CREATE TABLE IF NOT EXISTS leads (
          id BIGSERIAL PRIMARY KEY,
          reference_id TEXT NOT NULL,
          form_type TEXT NOT NULL,
          name TEXT,
          email TEXT,
          company TEXT,
          phone TEXT,
          subject TEXT,
          page_url TEXT,
          payload JSONB NOT NULL,
          recipients TEXT[],
          email_transport TEXT,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      schemaInitialized = true;
    }

    await sql`
      INSERT INTO leads (
        reference_id,
        form_type,
        name,
        email,
        company,
        phone,
        subject,
        page_url,
        payload,
        recipients,
        email_transport
      ) VALUES (
        ${referenceId},
        ${formType},
        ${name || null},
        ${email || null},
        ${company || null},
        ${phone || null},
        ${subject},
        ${pageUrl},
        ${JSON.stringify(payload)}::jsonb,
        ${recipients},
        ${emailTransport}
      )
    `;
    return true;
  } catch (err) {
    console.error('Neon Postgres lead insert failed:', err?.message || err);
    return false;
  }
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
  const phone = stripTags(data.phone || '', 60);
  const pageUrl = stripTags(data.pageUrl || 'https://kritintech.com', 500);
  const submittedAt = new Date().toISOString();

  const mailToList = parseRecipients(process.env.MAIL_TO);
  const mailFrom = process.env.MAIL_FROM || 'Kritin Tech Website <onboarding@resend.dev>';
  const icsAttachment = buildCalendarInvite({
    referenceId,
    callBooking: data.callBooking,
    name,
    replyTo,
    mailToList,
  });

  // Structured record in Vercel Runtime Logs so no lead is lost
  console.info(
    JSON.stringify({
      event: 'kritintech_lead',
      referenceId,
      formType,
      name,
      email: rawEmail,
      company,
      recipients: mailToList,
      hasCalendarInvite: Boolean(icsAttachment),
      subject,
      pageUrl,
      submittedAt,
    })
  );

  const ignoredKeys = new Set(['csrf_token', 'access_key', 'botcheck', 'honeypot', 'sendAutoReply']);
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
    `Recipients: ${mailToList.join(', ')}`,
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
      <p style="color: #64748b; font-size: 12px; margin-top: 16px;">Delivered to: ${escapeHtml(mailToList.join(', '))} · Submitted At (UTC): ${escapeHtml(submittedAt)}</p>
    </div>
  `;

  let transport = 'vercel-log';

  // 1. Resend (primary server-side email transport)
  if (process.env.RESEND_API_KEY) {
    try {
      const resendPayload = {
        from: mailFrom,
        to: mailToList,
        subject,
        text: textBody,
        html: htmlBody,
      };
      if (replyTo) resendPayload.reply_to = replyTo;
      if (icsAttachment) resendPayload.attachments = [icsAttachment];

      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(resendPayload),
      });

      if (resp.ok) {
        transport = 'resend';

        // Send submitter confirmation (with .ics invite attached for call bookings)
        if (
          data.sendAutoReply === true &&
          replyTo &&
          mailFrom.toLowerCase().includes('@kritintech.com')
        ) {
          try {
            const confirmPayload = {
              from: mailFrom,
              to: [replyTo],
              reply_to: 'sales@kritintech.com',
              subject: icsAttachment
                ? `Calendar Invite: Kritin Tech 30-Min Architecture Call (${referenceId})`
                : `We received your request (${referenceId}) — Kritin Tech`,
              text: icsAttachment
                ? `Hi ${name || 'there'},\n\nThank you for scheduling a 30-minute call with Kritin Tech (${referenceId}). We have attached a calendar invite (.ics) for your requested window (${data.callBooking?.selectedDay || 'Upcoming'}, ${data.callBooking?.selectedSlot || 'Pacific Time'}). Our principal architect will confirm the video link shortly.\n\nBest regards,\nKritin Tech\nsales@kritintech.com | https://kritintech.com`
                : `Hi ${name || 'there'},\n\nThank you for contacting Kritin Tech. We received your request (${referenceId}) and our principal engineering team will respond within 24 hours.\n\nBest regards,\nKritin Tech\nsales@kritintech.com | https://kritintech.com`,
            };
            if (icsAttachment) confirmPayload.attachments = [icsAttachment];

            await fetch('https://api.resend.com/emails', {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(confirmPayload),
            });
          } catch (confirmErr) {
            console.error('Resend auto-reply failed:', confirmErr?.message || confirmErr);
          }
        }
      } else {
        console.error('Resend API error:', resp.status, await resp.text());
      }
    } catch (err) {
      console.error('Resend request failed:', err?.message || err);
    }
  }

  // 2. Web3Forms fallback
  if (transport === 'vercel-log' && process.env.WEB3FORMS_ACCESS_KEY) {
    try {
      const resp = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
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
      if (resp.ok) transport = 'web3forms';
    } catch (err) {
      console.error('Web3Forms request failed:', err?.message || err);
    }
  }

  // 3. Optional CRM / Slack / Sheets Webhook (always fires in parallel if configured)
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
          phone,
          recipients: mailToList,
          hasCalendarInvite: Boolean(icsAttachment),
          pageUrl,
          submittedAt,
          fields: Object.fromEntries(rows),
        }),
      });
      if (resp.ok && transport === 'vercel-log') transport = 'webhook';
    } catch (err) {
      console.error('Webhook error:', err?.message || err);
    }
  }

  // 4. Permanent lead storage in Neon Postgres
  const dbSaved = await saveLeadToPostgres({
    referenceId,
    formType,
    name,
    email: rawEmail,
    company,
    phone,
    subject,
    pageUrl,
    payload: Object.fromEntries(rows),
    recipients: mailToList,
    emailTransport: transport,
  });

  return res.status(200).json({
    success: true,
    transport,
    referenceId,
    recipients: mailToList,
    hasCalendarInvite: Boolean(icsAttachment),
    dbSaved,
  });
}
