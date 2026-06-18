const { Resend } = require('resend');
const { getPaymentInstructions } = require('../config/payment');
const { formatInterviewDate } = require('../utils/interview');
const { slackEmailText, slackEmailHtml } = require('../config/community');

const FROM_EMAIL = process.env.FROM_EMAIL || 'onboarding@resend.dev';
const FROM_NAME = process.env.FROM_NAME || 'thenookhq';
const REPLY_TO = process.env.REPLY_TO || '';

const PAYMENT_INSTRUCTIONS = getPaymentInstructions();

let resendClient = null;

function hasValidResendKey() {
  const key = process.env.RESEND_API_KEY;
  return Boolean(key && key.startsWith('re_'));
}

function getResendClient() {
  if (!hasValidResendKey()) return null;
  if (!resendClient) {
    resendClient = new Resend(process.env.RESEND_API_KEY);
  }
  return resendClient;
}

function formatFromAddress() {
  return `${FROM_NAME} <${FROM_EMAIL}>`;
}

async function sendEmail({ to, subject, html, text }) {
  const resend = getResendClient();

  if (!resend) {
    console.log(`[Email skipped - no Resend key] To: ${to} | Subject: ${subject}`);
    return { skipped: true };
  }

  try {
    const payload = {
      from: formatFromAddress(),
      to,
      subject,
      html,
      text,
    };

    if (REPLY_TO) {
      payload.replyTo = REPLY_TO;
    }

    const { data, error } = await resend.emails.send(payload);

    if (error) {
      console.error(`[Email failed] To: ${to} | Subject: ${subject} | ${error.message}`);
      return { failed: true, error: error.message };
    }

    console.log(`[Email sent] To: ${to} | Subject: ${subject} | Id: ${data?.id || 'unknown'}`);
    return { sent: true, id: data?.id };
  } catch (error) {
    console.error(`[Email failed] To: ${to} | Subject: ${subject} | ${error.message}`);
    return { failed: true, error: error.message };
  }
}

async function sendRegistrationEmail(user) {
  return sendEmail({
    to: user.email,
    subject: 'Welcome to thenookhq | Registration Confirmed',
    text: `Hi ${user.name},\n\nThanks for registering with thenookhq. Sign in, choose your program, and submit your application to complete the next step.\n\nWe look forward to reviewing your application.`,
    html: `
      <p>Hi ${user.name},</p>
      <p>Thanks for registering with thenookhq.</p>
      <p>Sign in, choose your program, and submit your application to complete the next step.</p>
      <p>We look forward to reviewing your application.</p>
    `,
  });
}

async function sendApplicationReceivedEmail(user, application) {
  const programsText = application.secondProgramName
    ? `${application.programName} and ${application.secondProgramName}`
    : application.programName;

  return sendEmail({
    to: user.email,
    subject: 'Application Received | thenookhq Bootcamp',
    text: `Hi ${user.name},\n\nWe received your application for ${programsText}. Our team will review it and contact you about the next steps.\n\nStatus: ${application.status}`,
    html: `
      <p>Hi ${user.name},</p>
      <p>We received your application for <strong>${programsText}</strong>.</p>
      <p>Our team will review it and contact you about the next steps.</p>
      <p><strong>Status:</strong> ${application.status}</p>
    `,
  });
}

async function sendInterviewScheduledEmail(user, application) {
  const dateText = formatInterviewDate(application.interviewDate);

  return sendEmail({
    to: user.email,
    subject: 'Interview Scheduled | thenookhq Bootcamp',
    text: `Hi ${user.name},\n\nYour interview for ${application.programName} has been scheduled for ${dateText}.\n\n${application.interviewNotes || ''}`,
    html: `
      <p>Hi ${user.name},</p>
      <p>Your interview for <strong>${application.programName}</strong> has been scheduled.</p>
      <p><strong>Date:</strong> ${dateText}</p>
      ${application.interviewNotes ? `<p>${application.interviewNotes}</p>` : ''}
    `,
  });
}

async function sendDecisionEmail(user, application) {
  const accepted = application.status === 'Accepted' || application.status === 'Payment Pending';

  return sendEmail({
    to: user.email,
    subject: accepted ? 'Congratulations | Application Accepted' : 'Application Update | thenookhq Bootcamp',
    text: accepted
      ? `Hi ${user.name},\n\nCongratulations! You have been accepted into ${application.programName}. Payment instructions will follow shortly.${slackEmailText()}`
      : `Hi ${user.name},\n\nThank you for applying to ${application.programName}. After review, we are unable to offer you a place in this cohort.`,
    html: accepted
      ? `<p>Hi ${user.name},</p><p>Congratulations! You have been accepted into <strong>${application.programName}</strong>.</p><p>Payment instructions will follow shortly.</p>${slackEmailHtml()}`
      : `<p>Hi ${user.name},</p><p>Thank you for applying to <strong>${application.programName}</strong>.</p><p>After review, we are unable to offer you a place in this cohort.</p>`,
  });
}

async function sendPaymentInstructionsEmail(user, application) {
  return sendEmail({
    to: user.email,
    subject: 'Payment Instructions | thenookhq Bootcamp',
    text: `Hi ${user.name},\n\nYou have been accepted into ${application.programName}. Please complete payment using the instructions below:\n\n${PAYMENT_INSTRUCTIONS}`,
    html: `
      <p>Hi ${user.name},</p>
      <p>You have been accepted into <strong>${application.programName}</strong>.</p>
      <p>Please complete payment using the instructions below:</p>
      <pre style="white-space:pre-wrap;font-family:inherit;background:#f5f5f5;padding:1rem;border-radius:8px;">${PAYMENT_INSTRUCTIONS}</pre>
    `,
  });
}

async function sendEnrollmentConfirmationEmail(user, application) {
  return sendEmail({
    to: user.email,
    subject: 'Enrollment Confirmed | Welcome to thenookhq',
    text: `Hi ${user.name},\n\nYour payment has been confirmed and you are officially enrolled in ${application.programName}. Welcome to thenookhq!${slackEmailText()}`,
    html: `
      <p>Hi ${user.name},</p>
      <p>Your payment has been confirmed and you are officially enrolled in <strong>${application.programName}</strong>.</p>
      <p>Welcome to thenookhq!</p>
      ${slackEmailHtml()}
    `,
  });
}

async function sendWelcomeEmail(enrollment) {
  return sendEmail({
    to: enrollment.email,
    subject: 'Welcome to thenookhq Bootcamp',
    text: `Hi ${enrollment.name},\n\nYour payment has been confirmed. Welcome to the bootcamp!`,
    html: `<p>Hi ${enrollment.name},</p><p>Your payment has been confirmed. Welcome to the bootcamp!</p>`,
  });
}

module.exports = {
  sendRegistrationEmail,
  sendApplicationReceivedEmail,
  sendInterviewScheduledEmail,
  sendDecisionEmail,
  sendPaymentInstructionsEmail,
  sendEnrollmentConfirmationEmail,
  sendWelcomeEmail,
};
