// ============================================
// NAVIGATION ACTIVE STATE
// ============================================

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

function updateActiveNavLink() {
    let currentSection = '';

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === currentSection) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);
document.addEventListener('DOMContentLoaded', updateActiveNavLink);

// ============================================
// PROJECT FILTERING
// ============================================

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        // Get filter category
        const filterCategory = button.getAttribute('data-filter');

        // Filter projects with animation
        projectCards.forEach((card) => {
            const cardCategory = card.getAttribute('data-category');

            if (filterCategory === 'all' || cardCategory === filterCategory) {
                card.classList.remove('hidden');
                card.style.animation = 'none';
                // Trigger reflow to restart animation
                void card.offsetWidth;
                card.style.animation = 'scaleIn 0.6s ease-out';
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ============================================
// MOBILE HAMBURGER MENU
// ============================================

const hamburger = document.querySelector('.hamburger');
const navLinksContainer = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinksContainer.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        navLinksContainer.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ============================================
// FORM SUBMISSION
// ============================================

const form = document.querySelector('.contact-form form');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form values
    const formData = new FormData(form);

    // Simple validation
    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const message = form.querySelector('textarea').value.trim();

    if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
    }

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }

    // Show success message
    const submitBtn = form.querySelector('.submit-button');
    const originalText = submitBtn.textContent;

    submitBtn.textContent = 'Message Sent! ✓';
    submitBtn.style.backgroundColor = 'var(--accent-color)';

    // Reset form
    form.reset();

    // Restore button after 3 seconds
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.backgroundColor = 'var(--highlight-color)';
    }, 3000);
});

// ============================================
// SMOOTH SCROLL BEHAVIOR
// ============================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }
    });
});

// ============================================
// SCROLL ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe project cards for animation
document.querySelectorAll('.project-card').forEach((card) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// ============================================
// INTERACTIVE BUTTON EFFECTS
// ============================================

const buttons = document.querySelectorAll('button');

buttons.forEach((button) => {
    button.addEventListener('mouseenter', function () {
        this.style.overflow = 'hidden';
    });

    button.addEventListener('click', function (e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
    });
});

// ============================================
// DYNAMIC THEME (OPTIONAL)
// ============================================

// Check for user's color scheme preference
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    // Light theme preference detected - but we keep dark theme as default for this portfolio
    // You can add light theme support here if needed
}

// ============================================
// PAGE LOAD ANIMATIONS
// ============================================

window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ============================================
// PARALLAX EFFECT ON HERO DECORATION
// ============================================

const heroDecoration = document.querySelector('.hero-decoration');

if (heroDecoration) {
    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 20;
        const y = (e.clientY / window.innerHeight) * 20;

        heroDecoration.style.transform = `translate(${x}px, ${y}px)`;
    });
}

// ============================================
// ACCESSIBILITY IMPROVEMENTS
// ============================================

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu
        navLinksContainer.classList.remove('active');
        hamburger.classList.remove('active');
    }

    // Tab navigation for filter buttons
    if (e.key === 'Enter' && e.target.classList.contains('filter-btn')) {
        e.target.click();
    }
});

// ============================================
// LAZY LOAD IMAGES (if you add image backgrounds)
// ============================================

const projectImages = document.querySelectorAll('.project-image');

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // Add any lazy loading logic here
            entry.target.style.opacity = '1';
            imageObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

projectImages.forEach((image) => {
    image.style.opacity = '0';
    image.style.transition = 'opacity 0.6s ease-out';
    imageObserver.observe(image);
});
