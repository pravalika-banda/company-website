// Simple tab behavior: when clicking nav links we set focus to the target section
document.querySelectorAll('#main-nav a').forEach(link => {
  link.addEventListener('click', (e) => {
    // let the hash work normally ( :target in CSS will show section )
    // After default navigation, move focus to section for accessibility
    const id = link.getAttribute('href').slice(1);
    window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.focus();
    }, 10);
  });
});

// Form validation
const form = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  feedback.textContent = ''; // clear
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  const errors = [];
  if (name.length < 3) errors.push('Name must be at least 3 characters.');
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.push('Please enter a valid email.');
  if (message.length < 10) errors.push('Message must be at least 10 characters.');

  if (errors.length) {
    feedback.style.color = 'crimson';
    feedback.textContent = errors.join(' ');
    // set focus to first invalid field
    if (name.length < 3) document.getElementById('name').focus();
    else if (!/^\S+@\S+\.\S+$/.test(email)) document.getElementById('email').focus();
    else document.getElementById('message').focus();
  } else {
    // success (mock)
    feedback.style.color = 'green';
    feedback.textContent = 'Message sent (mock). Form cleared.';
    form.reset();
  }
});
