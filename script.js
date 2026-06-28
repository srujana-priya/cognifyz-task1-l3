// ==========================================
// Lumina Gallery - Premium Photography Portfolio
// Enhanced JavaScript with Animations & Effects
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all modules
  initLoader();
  initParticles();
  initNavigation();
  initSmoothScroll();
  initParallax();
  initGalleryFilter();
  initLightbox();
  initSlideshow();
  initTestimonialsSlider();
  initScrollReveal();
  initCounterAnimation();
  initImageLazyLoading();
  initTiltEffect();
  initMagneticButtons();
  initContactForm();
  initCursorEffects();
});

// ==========================================
// Loading Screen - Enhanced
// ==========================================
function initLoader() {
  const loader = document.getElementById('loadingOverlay');

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      // Trigger entrance animations after loader
      document.body.classList.add('loaded');
    }, 600);
  });

  // Fallback: hide loader after 2.5 seconds
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.classList.add('loaded');
  }, 2500);
}

// ==========================================
// Floating Particles Background
// ==========================================
function initParticles() {
  const particlesContainer = document.createElement('div');
  particlesContainer.className = 'particles-bg';
  document.body.prepend(particlesContainer);

  const colors = [
    'rgba(14, 165, 233, 0.15)',
    'rgba(45, 212, 191, 0.15)',
    'rgba(249, 115, 22, 0.1)',
    'rgba(168, 85, 247, 0.1)'
  ];

  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    const size = Math.random() * 15 + 5;
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const duration = Math.random() * 20 + 15;
    const delay = Math.random() * -20;
    const color = colors[Math.floor(Math.random() * colors.length)];

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x}%;
      top: ${y}%;
      background: ${color};
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      box-shadow: 0 0 ${size * 2}px ${color};
    `;

    particlesContainer.appendChild(particle);
  }
}

// ==========================================
// Navigation - Enhanced
// ==========================================
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Scroll effect with throttling
  let ticking = false;
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 80) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }

        // Hide/show navbar on scroll direction
        if (currentScroll > lastScroll && currentScroll > 300) {
          navbar.style.transform = 'translateY(-100%)';
        } else {
          navbar.style.transform = 'translateY(0)';
        }

        lastScroll = currentScroll;
        ticking = false;
      });

      ticking = true;
    }
  });

  // Mobile menu toggle
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Close menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)) {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 150;
      const sectionId = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(l => l.classList.remove('active'));
        if (link) link.classList.add('active');
      }
    });
  });
}

// ==========================================
// Smooth Scroll - Enhanced
// ==========================================
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');

      if (href === '#') return;

      e.preventDefault();

      const target = document.querySelector(href);

      if (target) {
        const offsetTop = target.offsetTop - 100;

        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });

        // Add visual feedback
        target.style.transition = 'box-shadow 0.3s ease';
        target.style.boxShadow = 'inset 0 4px 0 0 rgba(14, 165, 233, 0.5)';
        setTimeout(() => {
          target.style.boxShadow = 'none';
        }, 1000);
      }
    });
  });
}

// ==========================================
// Parallax Effects
// ==========================================
function initParallax() {
  const parallaxElements = document.querySelectorAll('.hero-bg, .stats-bg');

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrolled = window.pageYOffset;

        parallaxElements.forEach(element => {
          const speed = element.dataset.speed || 0.5;
          const yPos = scrolled * speed;
          element.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });

        ticking = false;
      });

      ticking = true;
    }
  });

  // Parallax on mouse move for hero
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.addEventListener('mousemove', (e) => {
      const heroRect = hero.getBoundingClientRect();
      const mouseX = e.clientX - heroRect.left;
      const mouseY = e.clientY - heroRect.top;

      const moveX = (mouseX - heroRect.width / 2) / 50;
      const moveY = (mouseY - heroRect.height / 2) / 50;

      const heroImg = hero.querySelector('.hero-img');
      const heroContent = hero.querySelector('.hero-content');

      if (heroImg) {
        heroImg.style.transform = `scale(1.1) translate(${moveX}px, ${moveY}px)`;
      }

      if (heroContent) {
        heroContent.style.transform = `translate(${-moveX * 0.3}px, ${-moveY * 0.3}px)`;
      }
    });
  }
}

// ==========================================
// Gallery Filter - Enhanced
// ==========================================
function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const loadMoreBtn = document.getElementById('loadMoreBtn');

  // Filter functionality with animations
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Ripple effect
      createRipple(btn, event);

      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      // Filter items with staggered animation
      galleryItems.forEach((item, index) => {
        const category = item.dataset.category;

        if (filter === 'all' || category === filter) {
          item.style.display = 'block';
          item.style.opacity = '0';
          item.style.transform = 'translateY(30px) scale(0.95)';

          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0) scale(1)';
            item.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
          }, index * 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'translateY(30px) scale(0.95)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // Load more functionality
  let visibleItems = 12;
  const totalItems = galleryItems.length;

  if (totalItems <= visibleItems) {
    if (loadMoreBtn) loadMoreBtn.style.display = 'none';
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      // Button animation
      loadMoreBtn.innerHTML = '<span style="animation: pulse 1s infinite">Loading...</span>';

      setTimeout(() => {
        visibleItems += 4;

        galleryItems.forEach((item, index) => {
          if (index < visibleItems && item.style.display === 'none') {
            item.style.display = 'block';
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';

            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'translateY(0)';
            }, (index % 4) * 100);
          }
        });

        if (visibleItems >= totalItems) {
          loadMoreBtn.style.display = 'none';
        } else {
          loadMoreBtn.innerHTML = 'Load More';
        }

        // Reinitialize lightbox for new images
        initLightbox();
      }, 500);
    });
  }
}

// ==========================================
// Lightbox - Enhanced
// ==========================================
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  if (!lightbox) return;

  // Collect all viewable images
  const viewButtons = document.querySelectorAll('.view-btn');
  const thumbItems = document.querySelectorAll('.thumb-item');
  let currentImages = [];
  let currentIndex = 0;

  // Gallery view buttons
  viewButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const imgSrc = btn.dataset.img;

      // Get current visible gallery images
      currentImages = Array.from(document.querySelectorAll('.gallery-item:not([style*="display: none"]) .view-btn'))
        .map(b => b.dataset.img);

      currentIndex = currentImages.indexOf(imgSrc);
      openLightbox(imgSrc);
    });
  });

  // Thumbnail items
  thumbItems.forEach((thumb, index) => {
    thumb.addEventListener('click', () => {
      currentImages = Array.from(thumbItems).map(t => t.querySelector('.thumb-img').dataset.full);
      currentIndex = index;
      openLightbox(currentImages[index]);
    });
  });

  // Open lightbox with animation
  function openLightbox(src) {
    lightboxImg.style.opacity = '0';
    lightboxImg.src = src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = getScrollbarWidth() + 'px';

    // Image load animation
    lightboxImg.onload = () => {
      lightboxImg.style.opacity = '1';
    };
  }

  // Close lightbox
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  }

  // Navigation with smooth transitions
  function showPrev() {
    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    lightboxImg.style.opacity = '0';
    lightboxImg.style.transform = 'translateX(50px) scale(0.95)';

    setTimeout(() => {
      lightboxImg.src = currentImages[currentIndex];
      lightboxImg.style.transform = 'translateX(0) scale(1)';
      lightboxImg.style.opacity = '1';
    }, 200);
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % currentImages.length;
    lightboxImg.style.opacity = '0';
    lightboxImg.style.transform = 'translateX(-50px) scale(0.95)';

    setTimeout(() => {
      lightboxImg.src = currentImages[currentIndex];
      lightboxImg.style.transform = 'translateX(0) scale(1)';
      lightboxImg.style.opacity = '1';
    }, 200);
  }

  // Event listeners
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', showPrev);
  lightboxNext.addEventListener('click', showNext);

  lightbox.querySelector('.lightbox-backdrop').addEventListener('click', closeLightbox);

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  });

  // Touch swipe support with better gesture handling
  let touchStartX = 0;
  let touchStartY = 0;
  let touchEndX = 0;

  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
  }, { passive: true });

  lightbox.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const touchEndY = e.changedTouches[0].screenY;
    const diffX = touchStartX - touchEndX;
    const diffY = Math.abs(touchStartY - touchEndY);

    // Only trigger if horizontal swipe is dominant
    if (Math.abs(diffX) > 50 && diffY < Math.abs(diffX)) {
      if (diffX > 0) {
        showNext();
      } else {
        showPrev();
      }
    }
  }, { passive: true });

  // Add transition styles
  lightboxImg.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
}

// Helper function to get scrollbar width
function getScrollbarWidth() {
  const outer = document.createElement('div');
  outer.style.cssText = 'visibility:hidden;overflow:scroll;position:absolute;';
  document.body.appendChild(outer);
  const width = outer.offsetWidth - outer.clientWidth;
  document.body.removeChild(outer);
  return width;
}

// ==========================================
// Slideshow - Enhanced
// ==========================================
function initSlideshow() {
  const wrapper = document.getElementById('slideshowWrapper');
  if (!wrapper) return;

  const slides = wrapper.querySelectorAll('.slide');
  const indicators = document.querySelectorAll('.indicator');
  const prevBtn = document.getElementById('slidePrev');
  const nextBtn = document.getElementById('slideNext');
  const progressBar = document.getElementById('progressBar');

  let currentSlide = 0;
  let autoPlayInterval;
  const slideInterval = 3000;

  // Start autoplay
  function startAutoPlay() {
    // Reset and start progress bar
    progressBar.style.animation = 'none';
    void progressBar.offsetWidth; // Trigger reflow
    progressBar.style.animation = 'progress 3s linear infinite';

    autoPlayInterval = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, slideInterval);
  }

  // Go to specific slide with enhanced transition
  function goToSlide(index) {
    // Add exit animation to current slide
    slides[currentSlide].style.transform = 'scale(1.1)';
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');

    // Calculate next slide
    currentSlide = (index + slides.length) % slides.length;

    // Prepare incoming slide
    slides[currentSlide].style.transform = 'scale(1)';
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');

    // Reset progress animation
    progressBar.style.animation = 'none';
    void progressBar.offsetWidth;
    progressBar.style.animation = 'progress 3s linear infinite';
  }

  // Navigation buttons with click feedback
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      createRipple(prevBtn, event);
      clearInterval(autoPlayInterval);
      goToSlide(currentSlide - 1);
      startAutoPlay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      createRipple(nextBtn, event);
      clearInterval(autoPlayInterval);
      goToSlide(currentSlide + 1);
      startAutoPlay();
    });
  }

  // Indicator clicks
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      createRipple(indicator, event);
      clearInterval(autoPlayInterval);
      goToSlide(index);
      startAutoPlay();
    });
  });

  // Pause on hover
  const container = document.querySelector('.slideshow-container');

  if (container) {
    container.addEventListener('mouseenter', () => {
      clearInterval(autoPlayInterval);
      progressBar.style.animationPlayState = 'paused';
    });

    container.addEventListener('mouseleave', () => {
      startAutoPlay();
      progressBar.style.animationPlayState = 'running';
    });

    // Touch support for mobile
    let touchStartX = 0;

    container.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      clearInterval(autoPlayInterval);
    }, { passive: true });

    container.addEventListener('touchend', (e) => {
      const touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;

      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          goToSlide(currentSlide + 1);
        } else {
          goToSlide(currentSlide - 1);
        }
      }

      startAutoPlay();
    }, { passive: true });
  }

  // Start autoplay on page load
  startAutoPlay();
}

// ==========================================
// Testimonials Slider - Enhanced
// ==========================================
function initTestimonialsSlider() {
  const track = document.getElementById('testimonialTrack');
  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  const prevBtn = document.getElementById('testPrev');
  const nextBtn = document.getElementById('testNext');

  let currentIndex = 0;
  let cardsPerView = getCardsPerView();

  function getCardsPerView() {
    if (window.innerWidth < 992) return 1;
    return 2;
  }

  function updateSlider(animate = true) {
    const cardWidth = cards[0].offsetWidth + 28; // Include gap
    const maxIndex = cards.length - cardsPerView;

    if (currentIndex > maxIndex) {
      currentIndex = maxIndex;
    }
    if (currentIndex < 0) {
      currentIndex = 0;
    }

    const offset = currentIndex * cardWidth;

    if (animate) {
      track.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    } else {
      track.style.transition = 'none';
    }

    track.style.transform = `translateX(-${offset}px)`;
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
      } else {
        // Bounce effect when at start
        prevBtn.style.transform = 'scale(0.9)';
        setTimeout(() => {
          prevBtn.style.transform = '';
        }, 150);
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const maxIndex = cards.length - cardsPerView;
      if (currentIndex < maxIndex) {
        currentIndex++;
        updateSlider();
      } else {
        // Bounce effect when at end
        nextBtn.style.transform = 'scale(0.9)';
        setTimeout(() => {
          nextBtn.style.transform = '';
        }, 150);
      }
    });
  }

  // Update on resize
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      cardsPerView = getCardsPerView();
      updateSlider(false);
    }, 100);
  });

  // Touch support
  let touchStartX = 0;

  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextBtn && nextBtn.click();
      } else {
        prevBtn && prevBtn.click();
      }
    }
  }, { passive: true });

  // Auto scroll
  let autoScrollInterval = setInterval(() => {
    const maxIndex = cards.length - cardsPerView;
    if (currentIndex < maxIndex) {
      currentIndex++;
    } else {
      currentIndex = 0;
    }
    updateSlider();
  }, 5000);

  // Pause on hover
  track.addEventListener('mouseenter', () => {
    clearInterval(autoScrollInterval);
  });

  track.addEventListener('mouseleave', () => {
    autoScrollInterval = setInterval(() => {
      const maxIndex = cards.length - cardsPerView;
      if (currentIndex < maxIndex) {
        currentIndex++;
      } else {
        currentIndex = 0;
      }
      updateSlider();
    }, 5000);
  });
}

// ==========================================
// Scroll Reveal Animation - Enhanced
// ==========================================
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Delay based on position in viewport
        const rect = entry.boundingClientRect;
        const windowWidth = window.innerWidth;
        const delay = Math.abs((rect.left + rect.width / 2) / windowWidth - 0.5) * 200;

        setTimeout(() => {
          entry.target.classList.add('active');
        }, delay);
      }
    });
  }, observerOptions);

  reveals.forEach(reveal => {
    observer.observe(reveal);
  });
}

// ==========================================
// Counter Animation - Enhanced
// ==========================================
function initCounterAnimation() {
  const counters = document.querySelectorAll('[data-count]');

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  counters.forEach(counter => {
    observer.observe(counter);
  });

  function animateCounter(element) {
    const target = parseInt(element.dataset.count);
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();

    // Add glow effect during animation
    element.style.textShadow = '0 0 30px rgba(14, 165, 233, 0.5)';

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function for smooth animation
      const easeOutExpo = 1 - Math.pow(2, -10 * progress);
      const current = Math.floor(start + (target - start) * easeOutExpo);

      element.textContent = current.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target.toLocaleString();
        // Remove glow after completion
        setTimeout(() => {
          element.style.textShadow = '';
        }, 500);
      }
    }

    requestAnimationFrame(updateCounter);
  }
}

// ==========================================
// Image Lazy Loading - Enhanced
// ==========================================
function initImageLazyLoading() {
  const images = document.querySelectorAll('img[loading="lazy"]');

  function showImage(img) {
    img.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    img.style.opacity = '1';
    img.style.transform = 'scale(1)';

    // Remove loading class from parent
    const parent = img.closest('.gallery-card');
    if (parent) {
      parent.classList.remove('loading');
    }
  }

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;

        // Initial hidden state
        img.style.opacity = '0';
        img.style.transform = 'scale(1.05)';

        // Check if already loaded (from cache)
        if (img.complete && img.naturalHeight !== 0) {
          showImage(img);
        } else {
          img.onload = () => showImage(img);
          img.onerror = () => {
            // Show anyway on error to avoid blank cards
            showImage(img);
          };
        }

        imageObserver.unobserve(img);
      }
    });
  }, {
    rootMargin: '100px'
  });

  images.forEach(img => {
    imageObserver.observe(img);
  });
}

// ==========================================
// Tilt Effect for Cards
// ==========================================
function initTiltEffect() {
  const cards = document.querySelectorAll('.gallery-card, .collection-card, .stat-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ==========================================
// Magnetic Button Effect
// ==========================================
function initMagneticButtons() {
  const buttons = document.querySelectorAll('.btn, .view-btn, .slide-nav, .lightbox-nav');

  buttons.forEach(button => {
    button.addEventListener('mousemove', (e) => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      button.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
    });

    button.addEventListener('mouseleave', () => {
      button.style.transform = '';
    });
  });
}

// ==========================================
// Contact Form - Enhanced
// ==========================================
function initContactForm() {
  const form = document.getElementById('contactForm');

  if (!form) return;

  // Add floating labels
  const inputs = form.querySelectorAll('input, textarea');

  inputs.forEach(input => {
    // Create wrapper for floating effect
    const wrapper = document.createElement('div');
    wrapper.className = 'input-wrapper';
    input.parentNode.insertBefore(wrapper, input);
    wrapper.appendChild(input);

    // Add focus effects
    input.addEventListener('focus', () => {
      wrapper.classList.add('focused');
    });

    input.addEventListener('blur', () => {
      if (!input.value) {
        wrapper.classList.remove('focused');
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Validate with visual feedback
    let isValid = true;

    if (!data.name) {
      showInputError(form.querySelector('#name'), 'Please enter your name');
      isValid = false;
    }

    if (!data.email) {
      showInputError(form.querySelector('#email'), 'Please enter your email');
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      showInputError(form.querySelector('#email'), 'Please enter a valid email');
      isValid = false;
    }

    if (!data.message) {
      showInputError(form.querySelector('#message'), 'Please enter your message');
      isValid = false;
    }

    if (!isValid) return;

    // Simulate form submission
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalContent = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <span>Sending</span>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10" stroke-dasharray="60" stroke-dashoffset="60">
          <animate attributeName="stroke-dashoffset" dur="1s" values="60;0" repeatCount="indefinite"/>
        </circle>
      </svg>
    `;

    // Simulate API call
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `
        <span>Sent!</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      `;

      showNotification('Thank you! Your message has been sent successfully.', 'success');
      form.reset();

      // Reset button after delay
      setTimeout(() => {
        submitBtn.innerHTML = originalContent;
      }, 3000);
    }, 1500);
  });

  function showInputError(input, message) {
    input.style.borderColor = 'var(--error-500)';

    // Shake animation
    input.style.animation = 'shake 0.5s ease';
    input.addEventListener('animationend', () => {
      input.style.animation = '';
    }, { once: true });

    // Remove error on focus
    input.addEventListener('focus', () => {
      input.style.borderColor = '';
    }, { once: true });
  }
}

// ==========================================
// Custom Cursor Effects
// ==========================================
function initCursorEffects() {
  // Create cursor elements
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.innerHTML = '<div class="cursor-dot"></div><div class="cursor-ring"></div>';
  document.body.appendChild(cursor);

  const cursorDot = cursor.querySelector('.cursor-dot');
  const cursorRing = cursor.querySelector('.cursor-ring');

  // Add styles dynamically
  const cursorStyles = document.createElement('style');
  cursorStyles.textContent = `
    .custom-cursor {
      position: fixed;
      pointer-events: none;
      z-index: 99999;
      mix-blend-mode: difference;
    }
    .cursor-dot {
      position: absolute;
      width: 8px;
      height: 8px;
      background: white;
      border-radius: 50%;
      transform: translate(-50%, -50%);
      transition: width 0.2s, height 0.2s;
    }
    .cursor-ring {
      position: absolute;
      width: 40px;
      height: 40px;
      border: 2px solid rgba(255, 255, 255, 0.5);
      border-radius: 50%;
      transform: translate(-50%, -50%);
      transition: all 0.15s ease-out;
    }
    .custom-cursor.hover .cursor-dot {
      width: 12px;
      height: 12px;
      background: var(--teal-400);
    }
    .custom-cursor.hover .cursor-ring {
      width: 60px;
      height: 60px;
      border-color: var(--teal-400);
    }
    @media (max-width: 992px) {
      .custom-cursor { display: none; }
    }
  `;
  document.head.appendChild(cursorStyles);

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;

  // Track mouse position
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  // Smooth ring animation
  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;

    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';

    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effect on interactive elements
  const interactiveElements = document.querySelectorAll('a, button, .gallery-card, .thumb-item, .collection-card');

  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
    });
  });
}

// ==========================================
// Ripple Effect
// ==========================================
function createRipple(element, event) {
  const rect = element.getBoundingClientRect();

  // Use center of element if no event position
  const x = event ? event.clientX - rect.left : rect.width / 2;
  const y = event ? event.clientY - rect.top : rect.height / 2;

  const ripple = document.createElement('span');
  ripple.className = 'ripple';

  const size = Math.max(rect.width, rect.height);

  ripple.style.cssText = `
    position: absolute;
    width: ${size}px;
    height: ${size}px;
    background: rgba(255, 255, 255, 0.4);
    border-radius: 50%;
    transform: translate(-50%, -50%) scale(0);
    animation: rippleEffect 0.6s ease-out forwards;
    pointer-events: none;
    left: ${x}px;
    top: ${y}px;
  `;

  element.style.position = 'relative';
  element.style.overflow = 'hidden';
  element.appendChild(ripple);

  ripple.addEventListener('animationend', () => {
    ripple.remove();
  });
}

// Add ripple animation styles
const rippleStyles = document.createElement('style');
rippleStyles.textContent = `
  @keyframes rippleEffect {
    to {
      transform: translate(-50%, -50%) scale(2);
      opacity: 0;
    }
  }
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-8px); }
    40% { transform: translateX(8px); }
    60% { transform: translateX(-8px); }
    80% { transform: translateX(8px); }
  }
`;
document.head.appendChild(rippleStyles);

// ==========================================
// Notification System - Enhanced
// ==========================================
function showNotification(message, type = 'success') {
  // Remove existing notification
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();

  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;

  const icon = type === 'success'
    ? '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>'
    : '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>';

  notification.innerHTML = `
    <div class="notification-content">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${icon}</svg>
      <span>${message}</span>
    </div>
    <div class="notification-progress"></div>
  `;

  // Add enhanced styles
  Object.assign(notification.style, {
    position: 'fixed',
    top: '24px',
    right: '24px',
    padding: '18px 28px',
    background: type === 'success'
      ? 'linear-gradient(135deg, #059669, #10b981)'
      : 'linear-gradient(135deg, #dc2626, #ef4444)',
    color: 'white',
    borderRadius: '16px',
    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.25)',
    zIndex: '99999',
    animation: 'notificationSlideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards',
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    overflow: 'hidden',
    minWidth: '300px'
  });

  const contentStyles = {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    position: 'relative',
    zIndex: '1'
  };

  notification.querySelector('.notification-content').style.cssText = contentStyles;

  notification.querySelector('svg').style.cssText = `
    width: 22px;
    height: 22px;
    flex-shrink: 0;
  `;

  notification.querySelector('.notification-progress').style.cssText = `
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: rgba(255, 255, 255, 0.3);
    animation: notificationProgress 4s linear forwards;
  `;

  // Add animation keyframes
  if (!document.querySelector('#notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
      @keyframes notificationSlideIn {
        from {
          transform: translateX(120%) rotate(10deg);
          opacity: 0;
        }
        to {
          transform: translateX(0) rotate(0);
          opacity: 1;
        }
      }
      @keyframes notificationSlideOut {
        to {
          transform: translateX(120%) rotate(-10deg);
          opacity: 0;
        }
      }
      @keyframes notificationProgress {
        from { width: 100%; }
        to { width: 0%; }
      }
    `;
    document.head.appendChild(style);
  }

  document.body.appendChild(notification);

  // Auto remove after 4 seconds
  setTimeout(() => {
    notification.style.animation = 'notificationSlideOut 0.3s ease forwards';
    setTimeout(() => notification.remove(), 300);
  }, 4000);
}

// ==========================================
// Utility Functions
// ==========================================

// Debounce function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}
