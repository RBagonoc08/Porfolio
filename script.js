// ──────────────────────────────────────────────
// Mobile nav toggle
// ──────────────────────────────────────────────
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('open');
    });
});

// ──────────────────────────────────────────────
// Smooth scroll (manual fallback alongside CSS scroll-behavior)
// ──────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchorEl => {
    anchorEl.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// ──────────────────────────────────────────────
// Fade-in on scroll
// ──────────────────────────────────────────────
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

// ──────────────────────────────────────────────
// Nav shadow + scroll-spy active link
// ──────────────────────────────────────────────
const nav = document.querySelector('nav');
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

function updateNavOnScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 40);

    let currentSectionId = sections[0]?.id;
    const scrollPos = window.scrollY + window.innerHeight * 0.35;

    sections.forEach(section => {
        if (scrollPos >= section.offsetTop) {
            currentSectionId = section.id;
        }
    });

    navLinkEls.forEach(link => {
        link.classList.toggle('active-link', link.dataset.section === currentSectionId);
    });
}

window.addEventListener('scroll', updateNavOnScroll, { passive: true });
updateNavOnScroll();

// ──────────────────────────────────────────────
// Typed role rotator
// ──────────────────────────────────────────────
const roles = ['Web Developer', 'UI/UX Designer', 'Creative Coder', 'Video Editor'];
const typedEl = document.getElementById('typedRole');
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
    const current = roles[roleIndex];

    if (!deleting) {
        charIndex++;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
            deleting = true;
            setTimeout(typeLoop, 1400);
            return;
        }
    } else {
        charIndex--;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeLoop, deleting ? 40 : 80);
}

typeLoop();

// ──────────────────────────────────────────────
// Animated stat counters (About section)
// ──────────────────────────────────────────────
const statEls = document.querySelectorAll('.stat-num');

function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1200;
    const start = performance.now();

    function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target;
    }

    requestAnimationFrame(tick);
}

const statObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCount(entry.target);
            obs.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statEls.forEach(el => statObserver.observe(el));

// ──────────────────────────────────────────────
// Animated skill bars
// ──────────────────────────────────────────────
const skillEls = document.querySelectorAll('.skill');

skillEls.forEach(el => {
    const level = el.dataset.level || '0';
    el.style.setProperty('--target-width', level + '%');
});

const skillObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

skillEls.forEach(el => skillObserver.observe(el));

// ──────────────────────────────────────────────
// Project filter tabs
// ──────────────────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const filterEmpty = document.getElementById('filterEmpty');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        let visibleCount = 0;

        projectCards.forEach(card => {
            const matches = filter === 'all' || card.dataset.category === filter;
            card.classList.toggle('hidden-card', !matches);
            if (matches) visibleCount++;
        });

        filterEmpty.hidden = visibleCount !== 0;
    });
});

// ──────────────────────────────────────────────
// Lightbox (click to preview full image)
// ──────────────────────────────────────────────
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || 'Full Preview';
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

document.querySelectorAll('.project-photo, .project-overlay').forEach(el => {
    el.addEventListener('click', function () {
        const img = this.classList.contains('project-photo')
            ? this
            : this.previousElementSibling;
        openLightbox(img.src, img.alt);
    });
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
});

// ──────────────────────────────────────────────
// Copy email to clipboard
// ──────────────────────────────────────────────
const copyEmailBtn = document.getElementById('copyEmailBtn');
const toast = document.getElementById('toast');
let toastTimeout;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 2200);
}

copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.email;
    try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied to clipboard ✓');
    } catch (err) {
        showToast('Could not copy — please copy manually');
    }
});

// ──────────────────────────────────────────────
// Back to top button
// ──────────────────────────────────────────────
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
}, { passive: true });

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});