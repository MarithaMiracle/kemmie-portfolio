/* ============================================================
   nav.js — hamburger menu toggle + smooth anchor scrolling
   ============================================================ */

const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

// Toggle mobile drawer open/closed
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
    // Prevent body scroll while drawer is open
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
});

// Close drawer when any mobile link is tapped
document.querySelectorAll('.mob-item').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
    });
});

// Smooth scroll for all in-page anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
