// ===== PIXEL ART PORTFOLIO - MAIN JS =====

document.addEventListener('DOMContentLoaded', function () {

  document.body.classList.add('page-fade');

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('contact-name');
      const email = document.getElementById('contact-email');
      const message = document.getElementById('contact-message');
      const alertBox = document.getElementById('form-alert');

      let valid = true;
      let errors = [];

      // Clear previous errors
      [name, email, message].forEach(f => f.classList.remove('is-invalid', 'is-valid'));

      // Validate name
      if (!name.value.trim() || name.value.trim().length < 2) {
        name.classList.add('is-invalid');
        errors.push('Name must be at least 2 characters.');
        valid = false;
      } else { name.classList.add('is-valid'); }

      // Validate email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        email.classList.add('is-invalid');
        errors.push('Please enter a valid email address.');
        valid = false;
      } else { email.classList.add('is-valid'); }

      // Validate message
      if (!message.value.trim() || message.value.trim().length < 10) {
        message.classList.add('is-invalid');
        errors.push('Message must be at least 10 characters.');
        valid = false;
      } else { message.classList.add('is-valid'); }

      // Show result
      alertBox.style.display = 'block';
      if (valid) {
        alert("Pesan berhasil terkirim");
        alertBox.className = 'pixel-alert pixel-alert-success mt-3';
        alertBox.innerHTML = '> MESSAGE_SENT.exe<br><small style="font-size:8px;font-family:Space Mono">Your message has been transmitted successfully. I\'ll get back to you soon!</small>';
        contactForm.reset();
        [name, email, message].forEach(f => f.classList.remove('is-valid'));
        setTimeout(() => { alertBox.style.display = 'none'; }, 5000);
      } else {
        alertBox.className = 'pixel-alert pixel-alert-danger mt-3';
        alertBox.innerHTML = '> ERROR: ' + errors.join(' | ');
        setTimeout(() => { alertBox.style.display = 'none'; }, 6000);
      }
    });
  }

  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 3px 0 #2196f3, 0 6px 20px rgba(33,150,243,0.2)';
      } else {
        navbar.style.boxShadow = '0 3px 0 #1565c0';
      }
    });
  }

    createPixelParticles();
});

function createPixelParticles() {
  const hero = document.querySelector('.hero-section');
  if (!hero) return;
  for (let i = 0; i < 12; i++) {
    const px = document.createElement('div');
    const size = [4, 8, 12][Math.floor(Math.random() * 3)];
    px.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      background: ${Math.random() > 0.5 ? '#2196f3' : '#4fc3f7'};
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      opacity: ${0.1 + Math.random() * 0.3};
      animation: floatPixel ${2 + Math.random() * 3}s ease-in-out ${Math.random() * 2}s infinite;
      pointer-events: none;
      z-index: 0;
    `;
    hero.appendChild(px);
  }
}
