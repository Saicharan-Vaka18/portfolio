// ================================
//  PORTFOLIO — script.js
//  1. Hamburger menu toggle
//  2. Scroll fade-up animation
//  3. Profile image error fallback
// ================================


// --------------------------------
// 1. HAMBURGER MENU
// --------------------------------

const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

hamburger.addEventListener('click', function () {
  // Toggle open class on both the button and the menu
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

// Close menu when a nav link is clicked
const navLinks = document.querySelectorAll('.nav-menu a');

navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});


// --------------------------------
// 2. SCROLL FADE-UP ANIMATION
// --------------------------------

// Pick the elements we want to animate when they scroll into view
const fadeElements = document.querySelectorAll(
  '.hero-text, .hero-image, .about-text, .about-cards, ' +
  '.skill-category, .project-card, .contact-box, .info-card'
);

// Add the fade-up class to each element so it starts hidden
fadeElements.forEach(function (el) {
  el.classList.add('fade-up');
});

// IntersectionObserver watches when elements enter the viewport
const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        // Add 'visible' class to trigger the CSS animation
        entry.target.classList.add('visible');
        // Stop watching this element after it's shown
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 } // trigger when 12% of the element is visible
);

// Start observing each element
fadeElements.forEach(function (el) {
  observer.observe(el);
});


// --------------------------------
// 3. PROFILE IMAGE FALLBACK
// --------------------------------

const profileImg    = document.getElementById('profileImg');
const imgPlaceholder = document.getElementById('imgPlaceholder');

if (profileImg) {
  profileImg.addEventListener('error', function () {
    // Hide the broken image
    profileImg.style.display = 'none';
    // Show the "SC" text placeholder instead
    imgPlaceholder.style.display = 'flex';
  });
}
