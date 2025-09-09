// FAQ toggle
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  question.addEventListener('click', () => {
    item.classList.toggle('active');
  });
});

// Enrollment form validation and backend integration
const enrollForm = document.getElementById('enroll-form');
const planSelect = document.getElementById('plan');
const selectedAmountEl = document.getElementById('selected-amount');

// Update amount on plan change
if (planSelect && selectedAmountEl) {
  const amounts = { 'early-bird': 100000, 'full': 150000 };
  const format = n => `₦${n.toLocaleString()}`;
  const updateAmount = () => {
    const plan = planSelect.value;
    selectedAmountEl.textContent = format(amounts[plan] || 150000);
  };
  planSelect.addEventListener('change', updateAmount);
  updateAmount();
}
if (enrollForm) enrollForm.addEventListener('submit', async function(e) {
  e.preventDefault();
  
  // Simple validation
  const name = enrollForm.name.value.trim();
  const email = enrollForm.email.value.trim();
  const countryCode = (enrollForm.countryCode && enrollForm.countryCode.value) || '';
  const phoneRaw = (enrollForm.phoneNumber && enrollForm.phoneNumber.value) || '';
  const whatsapp = `${countryCode}${phoneRaw}`.replace(/\s+/g, '');
  const plan = enrollForm.plan.value; // now only 'early-bird' or 'full'
  
  if (!name || !email || !whatsapp) {
    alert('Please fill in all required fields.');
    return;
  }
  
  try {
    // Show loading state
    const submitBtn = enrollForm.querySelector('.pay-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Processing...';
    submitBtn.disabled = true;
    
    // Send enrollment data to backend
    const response = await fetch('/api/enrollments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        phone: whatsapp,
        course: 'Software Developer Bootcamp',
        paymentPlan: plan
      })
    });
    
    if (response.ok) {
      // Store enrollment data
      const formData = { name, email, whatsapp, course: 'Software Developer Bootcamp', plan };
      localStorage.setItem('enrollmentData', JSON.stringify(formData));
      
      // Redirect to Paystack payment page
      window.location.href = 'https://paystack.shop/pay/e6dq5mn-rm';
    } else {
      throw new Error('Failed to create enrollment');
    }
  } catch (error) {
    console.error('Enrollment error:', error);
    alert('There was an error processing your enrollment. Please try again.');
    
    // Reset button
    const submitBtn = enrollForm.querySelector('.pay-btn');
    submitBtn.textContent = 'Proceed to Payment';
    submitBtn.disabled = false;
  }
}); 

// Pricing card click handlers
document.querySelectorAll('.price-box').forEach(box => {
  box.addEventListener('click', () => {
    const plan = box.getAttribute('data-plan');
    if (plan === 'free') {
      window.location.href = 'onboarding.html';
      return;
    }
    // For paid plans, set the select value and scroll to enroll
    const planSelectEl = document.getElementById('plan');
    if (planSelectEl) {
      if (plan === 'early-bird') planSelectEl.value = 'early-bird';
      if (plan === 'full') planSelectEl.value = 'full';
      planSelectEl.dispatchEvent(new Event('change'));
    }
    const enrollSection = document.getElementById('enroll');
    if (enrollSection) enrollSection.scrollIntoView({ behavior: 'smooth' });
  });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      box.click();
    }
  });
});