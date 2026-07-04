// Loan Consultancy Website main script

document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. Page Loader ---
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('fade-out');
      }, 500); // Small delay for visual comfort
    });
    // Fallback if load event already fired
    if (document.readyState === 'complete') {
      setTimeout(() => {
        loader.classList.add('fade-out');
      }, 500);
    }
  }

  // --- 2. Sticky Header & Scroll-to-Top Button ---
  const navbar = document.querySelector('.navbar');
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('sticky');
    } else {
      navbar.classList.remove('sticky');
    }

    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.remove('show');
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- 3. Mobile Navigation Menu ---
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links a');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // --- 4. Hero Text Typewriter Animation ---
  const typedTextSpan = document.querySelector(".typed-text");
  if (typedTextSpan) {
    const textArray = ["Personal Loans", "Home Loans", "Business Funding", "Education Support", "Mortgages"];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
      if (charIndex < textArray[textArrayIndex].length) {
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
      } else {
        setTimeout(erase, newTextDelay);
      }
    }

    function erase() {
      if (charIndex > 0) {
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
      } else {
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 100);
      }
    }

    setTimeout(type, 1000);
  }

  // --- 5. Statistics Counter Animation ---
  const counters = document.querySelectorAll('.stat-number');
  
  if (counters.length > 0) {
    const runCounters = () => {
      counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const suffix = counter.getAttribute('data-suffix') || '';
        const prefix = counter.getAttribute('data-prefix') || '';
        const duration = 2000; // 2 seconds animation duration
        const stepTime = 15;
        
        let start = 0;
        const increment = target / (duration / stepTime);
        
        const updateCount = () => {
          start += increment;
          if (start < target) {
            counter.innerText = prefix + Math.floor(start).toLocaleString('en-IN') + suffix;
            setTimeout(updateCount, stepTime);
          } else {
            counter.innerText = prefix + target.toLocaleString('en-IN') + suffix;
          }
        };
        
        updateCount();
      });
    };

    // IntersectionObserver for counters
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          runCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
      counterObserver.observe(statsSection);
    }
  }

  // --- 6. FAQ Accordion ---
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const currentItem = header.parentElement;
      const collapseEl = currentItem.querySelector('.accordion-collapse');
      const isActive = currentItem.classList.contains('active');
      
      // Close all accordion items
      document.querySelectorAll('.accordion-item').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.accordion-collapse').style.maxHeight = null;
      });
      
      if (!isActive) {
        currentItem.classList.add('active');
        collapseEl.style.maxHeight = collapseEl.scrollHeight + "px";
      }
    });
  });

  // --- 7. Testimonial Slider ---
  const sliderWrapper = document.querySelector('.testimonials-wrapper');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsContainer = document.querySelector('.slider-controls');
  
  if (sliderWrapper && slides.length > 0) {
    let currentSlide = 0;
    let slideInterval;
    
    // Create dots dynamic based on slides count
    slides.forEach((_, idx) => {
      const dot = document.createElement('span');
      dot.classList.add('slider-dot');
      if (idx === 0) dot.classList.add('active');
      dot.addEventListener('click', () => {
        goToSlide(idx);
        resetInterval();
      });
      dotsContainer.appendChild(dot);
    });
    
    const dots = document.querySelectorAll('.slider-dot');
    
    function goToSlide(n) {
      currentSlide = n;
      sliderWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentSlide);
      });
    }
    
    function nextSlide() {
      let next = (currentSlide + 1) % slides.length;
      goToSlide(next);
    }
    
    function startInterval() {
      slideInterval = setInterval(nextSlide, 5000);
    }
    
    function resetInterval() {
      clearInterval(slideInterval);
      startInterval();
    }
    
    sliderWrapper.addEventListener('mouseenter', () => clearInterval(slideInterval));
    sliderWrapper.addEventListener('mouseleave', startInterval);
    
    startInterval();
  }

  // --- 8. Contact Form Validation ---
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;
      
      // Validation helper function
      const validateField = (inputEl, condition, errorMsg) => {
        const parent = inputEl.parentElement;
        if (!condition) {
          parent.classList.add('error');
          parent.querySelector('.error-msg').textContent = errorMsg;
          isValid = false;
        } else {
          parent.classList.remove('error');
        }
      };

      // 1. Name validation
      const nameInput = document.getElementById('name');
      validateField(nameInput, nameInput.value.trim().length >= 3, "Name must be at least 3 characters");

      // 2. Phone validation (10 digits)
      const phoneInput = document.getElementById('phone');
      const phoneRegex = /^[6-9]\d{9}$/; // Standard Indian phone pattern
      validateField(phoneInput, phoneRegex.test(phoneInput.value.trim()), "Enter a valid 10-digit mobile number");

      // 3. Email validation
      const emailInput = document.getElementById('email');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      validateField(emailInput, emailRegex.test(emailInput.value.trim()), "Enter a valid email address");

      // 4. Loan Type validation
      const loanTypeSelect = document.getElementById('loanType');
      validateField(loanTypeSelect, loanTypeSelect.value !== "", "Please select a loan category");

      // 5. City validation
      const cityInput = document.getElementById('city');
      validateField(cityInput, cityInput.value.trim().length >= 2, "Please enter your city");

      // 6. Message validation
      const messageInput = document.getElementById('message');
      validateField(messageInput, messageInput.value.trim().length >= 10, "Message must be at least 10 characters");

      if (isValid) {
        // Form is valid - mock submission success
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        
        setTimeout(() => {
          alert("Thank you for your inquiry! One of our financial experts will contact you within 24 hours.");
          contactForm.reset();
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        }, 1500);
      }
    });

    // Clear error messages on input change
    const inputs = contactForm.querySelectorAll('.form-control');
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        input.parentElement.classList.remove('error');
      });
    });
  }

  // --- 9. Scroll Reveal Animations ---
  const revealItems = document.querySelectorAll('.reveal-item');
  
  if (revealItems.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealItems.forEach(item => {
      revealObserver.observe(item);
    });
  }

  // --- 10. Active Navigation Section Link Highlight ---
  const sections = document.querySelectorAll('section[id]');
  
  if (sections.length > 0) {
    window.addEventListener('scroll', () => {
      const scrollY = window.pageYOffset;
      
      sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120; // Offset for sticky navbar
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector(`.nav-links a[href*=${sectionId}]`);
        
        if (navLink) {
          if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-links a').forEach(el => el.classList.remove('active'));
            navLink.classList.add('active');
          } else {
            navLink.classList.remove('active');
          }
        }
      });
    });
  }
});
