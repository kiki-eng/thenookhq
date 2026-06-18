const DEFAULT_PAYMENT_INSTRUCTIONS = `Please transfer your bootcamp fee to:
Bank: Example Bank
Account Name: thenookhq
Account Number: 0123456789
Amount: As communicated during your acceptance

After payment, reply to this email with your proof of payment.`;

function getPaymentInstructions() {
  const raw = process.env.PAYMENT_INSTRUCTIONS;
  if (!raw) {
    return DEFAULT_PAYMENT_INSTRUCTIONS;
  }

  return raw.replace(/\\n/g, '\n');
}

function getContactEmail() {
  return process.env.FROM_EMAIL || 'hello@thenookhq.com';
}

module.exports = {
  getPaymentInstructions,
  getContactEmail,
};
