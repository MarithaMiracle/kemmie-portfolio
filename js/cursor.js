/* ============================================================
   cursor.js — custom gold dot + trailing ring cursor
   ============================================================ */

const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');

let mx = 0, my = 0;   // mouse position
let rx = 0, ry = 0;   // ring position (lags behind)

document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
});

function animateCursor() {
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';

    // Ring follows with easing
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';

    requestAnimationFrame(animateCursor);
}

animateCursor();

// Scale up cursor on interactive elements
document.querySelectorAll('a, button, .service-card, .about-card, .skill-tag').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
        ring.style.opacity = '0.2';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        ring.style.opacity = '0.6';
    });
});
