// Dynamic Interactive Script for Editkaro.in
document.addEventListener('DOMContentLoaded', () => {

  // 1. Particle Generator FX
  const particleContainer = document.getElementById('particles');
  if (particleContainer) {
    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');
      const size = Math.random() * 8 + 3;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${Math.random() * 100}%`;
      p.style.animationDelay = `${Math.random() * 10}s`;
      p.style.animationDuration = `${Math.random() * 10 + 8}s`;
      particleContainer.appendChild(p);
    }
  }

  // 2. Navbar Scroll Style & Mobile Toggle
  const navbar = document.getElementById('navbar');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // Close nav on link click
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => navLinks.classList.remove('active'));
  });

  // 3. Animated Number Counters (Stats Section)
  const statNumbers = document.querySelectorAll('.stat-number');
  let hasCounted = false;

  const countUp = () => {
    statNumbers.forEach(stat => {
      const target = +stat.getAttribute('data-target');
      let count = 0;
      const speed = target / 50;

      const updateCount = () => {
        count += speed;
        if (count < target) {
          stat.innerText = Math.ceil(count);
          setTimeout(updateCount, 30);
        } else {
          stat.innerText = target;
        }
      };
      updateCount();
    });
  };

  // 4. Scroll Reveal Animations (IntersectionObserver)
  const animatedElements = document.querySelectorAll('.fade-up, .fade-left, .fade-right');
  const observerOptions = { threshold: 0.15 };

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appear');

        // Trigger counter if stats section in view
        if (entry.target.classList.contains('stat-card') && !hasCounted) {
          hasCounted = true;
          countUp();
        }

        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => scrollObserver.observe(el));

  // 5. Portfolio Dynamic Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || filterValue === category) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // 6. Video Lightbox Modal
  const lightbox = document.getElementById('video-lightbox');
  const lightboxVideo = document.getElementById('lightbox-video');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxClose = document.getElementById('lightbox-close');

  portfolioCards.forEach(card => {
    card.addEventListener('click', () => {
      const videoSrc = card.getAttribute('data-video');
      const videoTitle = card.getAttribute('data-title');

      lightboxVideo.src = videoSrc;
      lightboxTitle.textContent = videoTitle;
      lightbox.classList.add('active');
      lightboxVideo.play();
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    lightboxVideo.pause();
    lightboxVideo.src = '';
  };

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  const sliderContainer = document.getElementById('ba-slider');
  const beforeWrapper = document.getElementById('ba-before-wrapper');
  const beforeImg = beforeWrapper ? beforeWrapper.querySelector('.ba-before') : null;
  const handle = document.getElementById('ba-handle');

  if (sliderContainer && beforeWrapper && handle) {
    let isDragging = false;
    let autoSweepActive = true;
    let sweepProgress = 0;
    let sweepDirection = 1;
    let animationFrameId = null;

    // Sync inner image width with container width for precise image alignment
    const syncImageWidth = () => {
      const containerWidth = sliderContainer.offsetWidth;
      sliderContainer.style.setProperty('--ba-slider-width', `${containerWidth}px`);
    };

    syncImageWidth();
    window.addEventListener('resize', syncImageWidth);

    const updateSliderPosition = (percentage) => {
      const clamped = Math.max(0, Math.min(100, percentage));
      beforeWrapper.style.width = `${clamped}%`;
      handle.style.left = `${clamped}%`;
    };

    const moveSlider = (clientX) => {
      const rect = sliderContainer.getBoundingClientRect();
      let position = clientX - rect.left;
      const percentage = (position / rect.width) * 100;
      updateSliderPosition(percentage);
    };

    // Auto-Sweep Animation Function
    const animateSweep = () => {
      if (!autoSweepActive) return;

      sweepProgress += 0.35 * sweepDirection;
      if (sweepProgress >= 80) sweepDirection = -1;
      if (sweepProgress <= 20) sweepDirection = 1;

      updateSliderPosition(sweepProgress);
      animationFrameId = requestAnimationFrame(animateSweep);
    };

    // Stop auto-sweep when user starts interacting
    const stopAutoSweep = () => {
      if (autoSweepActive) {
        autoSweepActive = false;
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
      }
    };

    // Start auto-sweep initial state (Starts at 50%)
    sweepProgress = 50;
    updateSliderPosition(50);
    animationFrameId = requestAnimationFrame(animateSweep);

    // Event Listeners for Dragging & User Touch Controls
    sliderContainer.addEventListener('mousedown', (e) => {
      stopAutoSweep();
      isDragging = true;
      moveSlider(e.clientX);
    });

    window.addEventListener('mouseup', () => { isDragging = false; });
    window.addEventListener('mousemove', (e) => {
      if (isDragging) moveSlider(e.clientX);
    });

    // Mobile Touch Support
    sliderContainer.addEventListener('touchstart', (e) => {
      stopAutoSweep();
      isDragging = true;
      moveSlider(e.touches[0].clientX);
    });

    window.addEventListener('touchend', () => { isDragging = false; });
    window.addEventListener('touchmove', (e) => {
      if (isDragging) moveSlider(e.touches[0].clientX);
    });
  }

  // 8. Testimonial Carousel
  const testimonials = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.slider-dots .dot');
  let currentTestimonial = 0;

  const showTestimonial = (index) => {
    testimonials.forEach(t => t.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));

    testimonials[index].classList.add('active');
    dots[index].classList.add('active');
  };

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      currentTestimonial = parseInt(dot.getAttribute('data-index'));
      showTestimonial(currentTestimonial);
    });
  });

  // Auto slide testimonials
  setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
  }, 6000);

  // 9. FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isOpen) item.classList.add('active');
    });
  });

  // 10. Contact Form Interactive Submit
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.style.display = 'none';
      formSuccess.style.display = 'flex';
    });
  }

  // 11. Back to Top Button
  const backToTopBtn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});