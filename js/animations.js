/* ============================================================
   animations.js — scroll-triggered reveal + form feedback
   ============================================================ */

// ── Scroll reveal ───────────────────────────────────────────
// Adds .visible to .fade-up elements when they enter the viewport.
// Small stagger delay between simultaneous entries.
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, i * 80);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-up').forEach(el => revealObserver.observe(el));

// ── Contact form submit feedback ────────────────────────────
// Handles actual form submission via FormSubmit.co without page reload
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = document.getElementById('submitBtn');
        const originalText = btn.textContent;

        btn.textContent = 'Sending...';
        btn.style.opacity = '0.8';

        fetch(contactForm.action, {
            method: 'POST',
            body: new FormData(contactForm),
            headers: {
                'Accept': 'application/json'
            }
        }).then(response => {
            if (response.ok) {
                btn.textContent = 'Message Sent ✓';
                btn.style.background = '#2d7a4f';
                btn.style.color = '#fff';
                contactForm.reset();
            } else {
                btn.textContent = 'Error. Try Again.';
                btn.style.background = '#cc0000';
                btn.style.color = '#fff';
            }
            btn.style.opacity = '1';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.style.color = '';
            }, 3000);
        }).catch(error => {
            btn.textContent = 'Error. Try Again.';
            btn.style.background = '#cc0000';
            btn.style.color = '#fff';
            btn.style.opacity = '1';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.style.color = '';
            }, 3000);
        });
    });
}