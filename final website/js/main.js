/**
 * Tech Community Portfolio - Main JavaScript
 * This file contains the logic for interactive elements:
 * - Mobile Navigation Toggle
 * - Intersection Observer for scroll animations
 * - Simple form validation (for contact page)
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initScrollAnimations();
  initFormValidation();
});

/**
 * Handles toggling the mobile navigation menu.
 */
function initMobileNav() {
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      // Toggle aria-expanded
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
      
      // Toggle classes for styling
      navToggle.classList.toggle('open');
      navLinks.classList.toggle('nav-open');
    });
  }
}

/**
 * Uses IntersectionObserver to trigger fade-in animations
 * when elements scroll into view.
 */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.fade-in');
  
  // Checking if IntersectionObserver is supported (modern browsers)
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Optional: stop observing once it's visible so animation only plays once
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animatedElements.forEach((el) => {
      scrollObserver.observe(el);
    });
  } else {
    // Fallback for older browsers: make everything visible immediately
    animatedElements.forEach((el) => {
      el.classList.add('visible');
    });
  }
}

/**
 * Basic HTML5 form validation augmentation
 * Provides feedback directly on the page instead of just browser popups
 */
function initFormValidation() {
  const form = document.getElementById('contactForm');
  
  if (form) {
    form.addEventListener('submit', (e) => {
      if (!form.checkValidity()) {
        e.preventDefault();
        e.stopPropagation();
        
        // Simple alert or custom logic here
        // The assignment asks for custom js, let's create a dynamic message
        let errorMsg = document.getElementById('form-error-msg');
        if (!errorMsg) {
          errorMsg = document.createElement('div');
          errorMsg.id = 'form-error-msg';
          errorMsg.style.color = '#ff6b6b';
          errorMsg.style.marginTop = '1rem';
          errorMsg.style.padding = '1rem';
          errorMsg.style.backgroundColor = 'rgba(255, 107, 107, 0.1)';
          errorMsg.style.borderLeft = '4px solid #ff6b6b';
          errorMsg.style.borderRadius = '4px';
          form.prepend(errorMsg);
        }
        errorMsg.textContent = 'Please fill out all required fields correctly before submitting.';
      }
      form.classList.add('was-validated');
    });
  }
}
