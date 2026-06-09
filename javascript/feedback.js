const faqs = [
  { question: "How quickly will I get a response?", answer: "Our support team typically replies within 24 hours. We'll always do our best to help you plan your next trip." },
  { question: "Can I save my budget plans?", answer: "Yes! The Trip Budget Planner stores your saved trips locally so you can review them later." },
  { question: "Will my wishlist be available across sessions?", answer: "Yes. Saved trip suggestions and visited destinations are stored in your browser using localStorage." },
];

function renderFaqs() {
  const accordion = document.getElementById('faq-accordion');
  accordion.innerHTML = faqs.map((faq, index) => `
    <div class="accordion-item">
      <button class="accordion-header" type="button" data-index="${index}">
        ${faq.question}
        <span class="accordion-icon">+</span>
      </button>
      <div class="accordion-panel">${faq.answer}</div>
    </div>
  `).join('');

  const headers = accordion.querySelectorAll('.accordion-header');
  headers.forEach(button => {
    button.addEventListener('click', () => {
      const panel = button.nextElementSibling;
      const isExpanded = button.classList.toggle('active');
      panel.style.maxHeight = isExpanded ? panel.scrollHeight + 'px' : '0px';
      button.querySelector('.accordion-icon').textContent = isExpanded ? '−' : '+';
    });
  });

  if (headers.length > 0) {
    headers[0].click();
  }
}

function saveFeedback(feedback) {
  const previous = JSON.parse(localStorage.getItem('travelnestFeedback') || '[]');
  previous.push(feedback);
  localStorage.setItem('travelnestFeedback', JSON.stringify(previous));
}

document.addEventListener('DOMContentLoaded', () => {
  renderFaqs();

  const form = document.getElementById('feedback-form');
  const messageBox = document.getElementById('feedback-message');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        messageBox.textContent = 'Please complete all fields before submitting.';
        messageBox.className = 'message error';
        messageBox.style.display = 'block';
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        messageBox.textContent = 'Enter a valid email address to continue.';
        messageBox.className = 'message error';
        messageBox.style.display = 'block';
        return;
      }

      saveFeedback({ name, email, message, date: new Date().toISOString() });
      form.reset();
      messageBox.textContent = 'Thank you for your feedback! Your message has been saved.';
      messageBox.className = 'message success';
      messageBox.style.display = 'block';
    });
  }
});
