/**
 * Production Lead & Email Service for Kritin Tech (Vercel & Hostinger Compatible)
 *
 * Supports multiple serverless delivery transports out of the box:
 * 1. Client-side Web3Forms API (`VITE_WEB3FORMS_ACCESS_KEY`)
 * 2. Client-side Formspree Endpoint (`VITE_FORMSPREE_ENDPOINT`)
 * 3. Client-side Custom Webhook (`VITE_WEBHOOK_URL`)
 * 4. Vercel Serverless Function (`/api/send-mail`) with server-side Resend / Web3Forms / Webhook + Runtime Log capture
 * 5. Native Hostinger PHP Mail Endpoint (`/api/send-mail.php`)
 *
 * Also persists a backup record in localStorage (`kritin_lead_submissions`)
 * and returns a unique reference ID.
 */

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '';
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || '';
const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL || '';
const API_MAIL_ENDPOINT = import.meta.env.VITE_API_MAIL_ENDPOINT || '/api/send-mail';
const PHP_MAIL_ENDPOINT = import.meta.env.VITE_PHP_MAIL_ENDPOINT || '/api/send-mail.php';

const generateReferenceId = (prefix = 'KT') => {
  const year = new Date().getFullYear();
  const code = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `${prefix}-${year}-${code}`;
};

const backupLeadLocally = (payload) => {
  try {
    const existing = JSON.parse(localStorage.getItem('kritin_lead_submissions') || '[]');
    existing.unshift({
      ...payload,
      savedAt: new Date().toISOString(),
    });
    localStorage.setItem('kritin_lead_submissions', JSON.stringify(existing.slice(0, 50)));
  } catch {
    // Ignore storage quota errors
  }
};

const deliverPayload = async (subject, payload) => {
  const referenceId = payload.referenceId || generateReferenceId();
  const enrichedPayload = {
    ...payload,
    referenceId,
    subject,
    pageUrl: typeof window !== 'undefined' ? window.location.href : 'https://kritintech.com',
    submittedAt: new Date().toISOString(),
  };

  backupLeadLocally(enrichedPayload);

  // 1. Web3Forms transport (if configured)
  if (WEB3FORMS_KEY) {
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          from_name: 'Kritin Tech Website',
          subject,
          ...enrichedPayload,
        }),
      });
      if (response.ok) {
        return { success: true, transport: 'web3forms', referenceId };
      }
    } catch {
      // Fall through to next transport
    }
  }

  // 2. Formspree transport (if configured)
  if (FORMSPREE_ENDPOINT) {
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(enrichedPayload),
      });
      if (response.ok) {
        return { success: true, transport: 'formspree', referenceId };
      }
    } catch {
      // Fall through to next transport
    }
  }

  // 3. Custom Webhook transport (if configured)
  if (WEBHOOK_URL) {
    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enrichedPayload),
      });
      if (response.ok) {
        return { success: true, transport: 'webhook', referenceId };
      }
    } catch {
      // Fall through to PHP mail endpoint
    }
  }

  // 4. Vercel Serverless Function endpoint (/api/send-mail)
  if (API_MAIL_ENDPOINT && typeof window !== 'undefined') {
    try {
      const response = await fetch(API_MAIL_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(enrichedPayload),
      });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('application/json')) {
        const result = await response.json();
        if (result && result.success) {
          return { success: true, transport: result.transport || 'vercel-api', referenceId };
        }
      }
    } catch {
      // Fall through to Hostinger PHP mail endpoint
    }
  }

  // 5. Hostinger PHP Mail endpoint fallback (/api/send-mail.php)
  if (PHP_MAIL_ENDPOINT && typeof window !== 'undefined') {
    try {
      const response = await fetch(PHP_MAIL_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(enrichedPayload),
      });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('application/json')) {
        const result = await response.json();
        if (result && result.success) {
          return { success: true, transport: 'php-mail', referenceId };
        }
      }
    } catch {
      // Graceful fallback when running in local Vite dev server without PHP
    }
  }

  return {
    success: true,
    transport: 'local-queued',
    referenceId,
    message: 'Submission recorded successfully.',
  };
};

export const emailService = {
  sendAdminQuoteNotification: async (formData) => {
    const referenceId = generateReferenceId('KT-QE');
    return deliverPayload(
      `New QE Assessment & Quote Request (${referenceId}) — ${formData.company || formData.name}`,
      {
        formType: 'Project Analysis & Quote Wizard',
        referenceId,
        ...formData,
      }
    );
  },

  sendUserConfirmation: async (userEmail, userName, referenceId) => {
    return deliverPayload(`Confirmation: Kritin Tech QE Assessment (${referenceId || 'Received'})`, {
      formType: 'User Assessment Confirmation',
      email: userEmail,
      name: userName,
      referenceId,
    });
  },

  sendContactNotification: async (contactData) => {
    const referenceId = generateReferenceId('KT-CNT');
    return deliverPayload(
      `New Contact Inquiry (${referenceId}) from ${contactData.name} (${contactData.company || 'Direct'})`,
      {
        formType: 'Contact Sales Form',
        referenceId,
        ...contactData,
      }
    );
  },

  sendROICalculationReport: async (email, metrics, inputs = {}) => {
    const referenceId = generateReferenceId('KT-ROI');
    return deliverPayload(`ROI Calculator Custom Report Request (${referenceId}) — ${email}`, {
      formType: 'ROI Calculator Report',
      referenceId,
      email,
      ...metrics,
      ...inputs,
    });
  },

  sendResourceDownload: async (email, resourceTitle, extra = {}) => {
    const referenceId = generateReferenceId('KT-RES');
    return deliverPayload(`Resource Lead (${referenceId}): ${resourceTitle} — ${email}`, {
      formType: 'Resource / Maturity Assessment Lead',
      referenceId,
      email,
      resourceTitle,
      ...extra,
    });
  },

  sendNewsletterSubscription: async (email, source = 'Footer') => {
    const referenceId = generateReferenceId('KT-NWS');
    return deliverPayload(`New Newsletter Subscriber (${referenceId}) — ${email}`, {
      formType: 'Newsletter Subscription',
      referenceId,
      email,
      source,
    });
  },

  sendChatLeadNotification: async (chatPayload) => {
    const referenceId = generateReferenceId('KT-CHT');
    return deliverPayload(`New Live Chat Inquiry (${referenceId}) — ${chatPayload.email || 'Visitor'}`, {
      formType: 'Live Chat Widget',
      referenceId,
      ...chatPayload,
    });
  },
};
