/* ==========================================================================
   PORTFOLIO — PREMIUM INTERACTIVE MECHANICS (VANILLA EDITION)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar Scroll Active State ── */
  const navbar = document.getElementById('navbar');
  const handleNavbarScroll = () => {
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /* ── Mobile Dropdown Menu Toggle ── */
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isActive = mobileMenu.classList.toggle('active');
      const spans = mobileMenuBtn.querySelectorAll('span');
      if (isActive) {
        spans[0].style.transform = 'translateY(5px) rotate(45deg)';
        spans[1].style.transform = 'translateY(-5px) rotate(-45deg)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.transform = 'none';
      }
    });

    // Close menu when hitting mobile links
    mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        const spans = mobileMenuBtn.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.transform = 'none';
      });
    });
  }

  /* ── Mouse Coordinates Tracker ── */
  let mouseX = -100, mouseY = -100;
  let isMouseOnScreen = false;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    isMouseOnScreen = true;
  });

  document.addEventListener('mouseleave', () => {
    isMouseOnScreen = false;
  });

  /* ── 3-D Interactive Card Tilting on Mouse Move ── */
  const tiltCards = document.querySelectorAll('[data-tilt]');
  tiltCards.forEach(card => {
    const listener = card.parentElement || card;

    listener.addEventListener('mousemove', (e) => {
      const rect = listener.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate rotation offset: max tilt limit 12 degrees
      const rotateX = (centerY - y) / 12;
      const rotateY = (x - centerX) / 12;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    listener.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
  });

  /* ── Magnetic Buttons (Snaps buttons slightly to mouse cursor) ── */
  const magneticElements = document.querySelectorAll('[data-magnetic]');
  magneticElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      // Pull element towards mouse (30% offset weight)
      el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });

    el.style.transition = 'transform 0.1s ease-out';

    el.addEventListener('mouseleave', () => {
      el.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
      el.style.transform = 'translate(0, 0)';
    });
  });

  /* ── Scroll-Triggered Fade & Blur Reveals via IntersectionObserver ── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target); // Trigger once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealEls.forEach(el => {
    revealObserver.observe(el);
  });

  /* ── Contact Form Transmission Terminal Logger ── */
  const contactForm = document.getElementById('contact-form');
  const termLog = document.getElementById('form-terminal-log');

  if (contactForm && termLog) {
    const formFields = contactForm.querySelectorAll('.form-input, .form-textarea');

    // Print typing activities into log block
    formFields.forEach(field => {
      field.addEventListener('focus', () => {
        termLog.innerHTML = `[SYS_LOG] TRANSLINK CHANNELS ACTIVE...<br>[SYS_LOG] BUFFERING INPUT ROUTE [${field.id.toUpperCase()}]...`;
      });
      field.addEventListener('input', () => {
        termLog.innerHTML = `[SYS_LOG] ENCRYPTING INCOMING PACKET STREAM...<br>[SYS_LOG] WRITING DATA BUFFER FOR [${field.id.toUpperCase()}]...`;
      });
    });

    window.handleFormSubmit = (e) => {
      e.preventDefault();

      const nameVal = document.getElementById('name').value;
      const emailVal = document.getElementById('email').value;
      const messageVal = document.getElementById('message').value;

      termLog.innerHTML = `[SYS_LOG] PACKET SEALED AND SECURED.<br>[SYS_LOG] ESTABLISHING ROUTE TO mhdajnascp@gmail.com...`;

      setTimeout(() => {
        termLog.innerHTML = `[SYS_LOG] DEPLOYING PACKAGE VIA MAIL ROUTER...<br>[SYS_LOG] CONVERSATION CHANNELS RE-ESTABLISHED.`;

        // Open standard system prefilled mail client redirection
        const mailtoUrl = `mailto:mhdajnascp@gmail.com?subject=Portfolio%20Connection%20from%20${encodeURIComponent(nameVal)}&body=Sender%20Name:%20${encodeURIComponent(nameVal)}%0ASender%20Email:%20${encodeURIComponent(emailVal)}%0A%0AMessage:%20${encodeURIComponent(messageVal)}`;
        window.location.href = mailtoUrl;

        setTimeout(() => {
          contactForm.reset();
          termLog.innerHTML = `[SYS_LOG] TRANSLINK IDLE...<br>[SYS_LOG] INPUT_STREAM CONTEXT SECURE...`;
        }, 3000);
      }, 1500);
    };
  }

  /* ── Scramble "Spoil" Text Effect on Hover for Hero Title ── */
  const scrambleChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!<>-_\\/[]{}—=+*^?#";
  const heroTitleSpans = document.querySelectorAll('.hero-title span');

  heroTitleSpans.forEach(span => {
    span.dataset.original = span.innerText;

    span.addEventListener("mouseenter", () => {
      clearInterval(span.scrambleInterval);
      span.scrambleInterval = setInterval(() => {
        span.innerText = span.dataset.original.split('').map(char => {
          if (char === ' ') return ' ';
          return scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
        }).join('');
      }, 45); // Speed of scramble
    });

    span.addEventListener("mouseleave", () => {
      clearInterval(span.scrambleInterval);
      span.innerText = span.dataset.original;
    });
  });


});
