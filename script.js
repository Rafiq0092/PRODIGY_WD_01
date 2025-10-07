// ===========================
// Navigation Bar Functionality
// ===========================

// Get DOM elements
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');

// ===========================
// Scroll Effect for Navbar
// ===========================

/**
 * Changes navbar style when page is scrolled
 * Adds 'scrolled' class when scroll position > 50px
 */
function handleScroll() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Listen for scroll events
window.addEventListener('scroll', handleScroll);

// ===========================
// Mobile Menu Toggle
// ===========================

/**
 * Toggles mobile menu open/close
 * Adds animation to hamburger icon
 */
function toggleMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');

    // Prevent body scroll when menu is open
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

// Click handler for hamburger menu
hamburger.addEventListener('click', toggleMenu);

// ===========================
// Smooth Scroll Navigation
// ===========================

/**
 * Smooth scroll to section when nav link is clicked
 * Closes mobile menu after navigation
 */
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        // Get target section ID from href
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }

            // Smooth scroll to section
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });

    // Enhanced hover effect
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });

    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ===========================
// Close Mobile Menu on Outside Click
// ===========================

/**
 * Closes mobile menu when clicking outside
 */
document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') &&
        !navMenu.contains(e.target) &&
        !hamburger.contains(e.target)) {
        toggleMenu();
    }
});

// ===========================
// Contact Form Handling
// ===========================

/**
 * Handles contact form submission
 * Validates inputs and shows success message
 */
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Basic validation
    if (name && email && subject && message) {
        // Show success message
        alert(`Thank you, ${name}! Your message has been sent successfully. We'll get back to you soon.`);

        // Reset form
        contactForm.reset();
    } else {
        alert('Please fill in all fields.');
    }
});

// ===========================
// Enhanced Scroll Animations
// ===========================

/**
 * Adds fade-in animation to elements when they enter viewport
 */
function observeElements() {
    const elements = document.querySelectorAll('.service-card, .about-content, .stat-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';

                setTimeout(() => {
                    entry.target.style.transition = 'all 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    elements.forEach(element => observer.observe(element));
}

// Initialize scroll animations when DOM is loaded
document.addEventListener('DOMContentLoaded', observeElements);

// ===========================
// Active Navigation Link Highlight
// ===========================

/**
 * Highlights current section in navigation
 * Changes active link based on scroll position
 */
function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            correspondingLink?.classList.add('active');
        } else {
            correspondingLink?.classList.remove('active');
        }
    });
}

// Listen for scroll to update active navigation
window.addEventListener('scroll', highlightActiveSection);

// ===========================
// Parallax Effect for Hero Section
// ===========================

/**
 * Creates subtle parallax effect on hero content
 */
function parallaxEffect() {
    const heroContent = document.querySelector('.hero-content');
    const scrolled = window.pageYOffset;

    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroContent.style.opacity = 1 - (scrolled / 600);
    }
}

window.addEventListener('scroll', parallaxEffect);

// ===========================
// Button Ripple Effect
// ===========================

/**
 * Adds ripple animation to buttons on click
 */
function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.classList.add('ripple');

    button.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
}

// Add ripple effect to all buttons
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('click', createRipple);
});

// ===========================
// Performance Optimization
// ===========================

/**
 * Throttle function to limit scroll event frequency
 */
function throttle(func, wait) {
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

// Apply throttling to scroll-heavy functions
window.addEventListener('scroll', throttle(handleScroll, 10));
window.addEventListener('scroll', throttle(highlightActiveSection, 50));
window.addEventListener('scroll', throttle(parallaxEffect, 10));

// ===========================
// Initialize on Page Load
// ===========================

/**
 * Runs initialization functions when page loads
 */
window.addEventListener('load', () => {
    // Set initial navbar state
    handleScroll();

    // Highlight active section
    highlightActiveSection();

    // Add loaded class for animations
    document.body.classList.add('loaded');
});

console.log('Interactive navigation and landing page initialized successfully!');
