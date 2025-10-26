(function () {
    const preloader = document.getElementById('preloader');
    const header = document.getElementById('header');
    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('navLinks');
    const typewriter = document.getElementById('typewriter');
    const heroBg = document.getElementById('heroBg');
    const ctaButton = document.getElementById('ctaButton');
    const modal = document.getElementById('modal');
    const modalClose = document.getElementById('modalClose');
    const contactForm = document.getElementById('contactForm');

    window.addEventListener('load', () => {
        if (preloader) setTimeout(() => preloader.classList.add('hidden'), 1200);
    });

    function onScroll() {
        if (header) {
            if (window.scrollY > 100) header.classList.add('scrolled');
            else header.classList.remove('scrolled');
        }
        if (heroBg) heroBg.style.transform = `translateY(${window.scrollY * 0.5}px)`;
    }
    window.addEventListener('scroll', onScroll);

    if (burger && navLinks) {

        function toggleMobileNav(open) {
            const shouldOpen = open === undefined ? !navLinks.classList.contains('active') : open;
            burger.setAttribute('aria-expanded', String(shouldOpen));
            burger.classList.toggle('active', shouldOpen);
            navLinks.classList.toggle('active', shouldOpen);
            document.body.style.overflow = shouldOpen ? 'hidden' : '';
        }

        burger.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMobileNav();
        });

        document.addEventListener('click', (e) => {
            if (!navLinks.classList.contains('active')) return;
            if (navLinks.contains(e.target) || burger.contains(e.target)) return;
            toggleMobileNav(false);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) toggleMobileNav(false);
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && navLinks.classList.contains('active')) toggleMobileNav(false);
        });
    }

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (burger) {
                burger.classList.remove('active');
                burger.setAttribute('aria-expanded', 'false');
            }
            if (navLinks) navLinks.classList.remove('active');
        });
    });

    (function startType() {
        if (!typewriter) return;
        const text = 'Brew & Bloom';
        let i = 0;
        function type() {
            if (i < text.length) {
                typewriter.textContent += text.charAt(i++);
                setTimeout(type, 120);
            }
        }
        setTimeout(type, 500);
    })();

    document.querySelectorAll('.cta-button').forEach(button => {
        button.addEventListener('click', function () {
            this.classList.add('ripple');
            setTimeout(() => this.classList.remove('ripple'), 600);
        });
    });

    const observerOptions = { threshold: 0.2, rootMargin: '0px 0px -80px 0px' };
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, observerOptions);

    document.querySelectorAll('[data-animate], [data-animate-gallery]').forEach(el => revealObserver.observe(el));

    let counterStarted = false;
    function animateCounter(el, target, duration = 2000) {
        let start = 0;
        const steps = Math.max(1, Math.floor(duration / 16));
        const inc = target / steps;
        const timer = setInterval(() => {
            start += inc;
            if (start >= target) {
                el.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(start).toLocaleString();
            }
        }, 16);
    }

    const counterSection = document.querySelector('.counter-section');
    if (counterSection) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !counterStarted) {
                    counterStarted = true;
                    document.querySelectorAll('.counter-number').forEach(c => {
                        const target = parseInt(c.dataset.count || '0', 10);
                        animateCounter(c, target, 2000);
                    });
                }
            });
        }, observerOptions);
        counterObserver.observe(counterSection);
    }

    if (ctaButton && modal) {
        ctaButton.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    }

    if (modalClose && modal) {
        modalClose.addEventListener('click', () => {
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = 'auto';
        });
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                modal.setAttribute('aria-hidden', 'true');
                document.body.style.overflow = 'auto';
            }
        });
    }

    document.querySelectorAll('.menu-card').forEach(card => {
        const img = card.querySelector('.card-img.full-cover');
        const info = card.querySelector('.menu-info');
        let raf = null;
        let lastX = 0;
        let lastY = 0;
        const maxTilt = 10;
        const scaleOnHover = 1.03;
        const depthImg = 30;
        const depthInfo = 12;

        function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

        function applyTilt() {
            const rect = card.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = lastX - cx;
            const dy = lastY - cy;
            const ry = clamp((dx / (rect.width / 2)) * maxTilt, -maxTilt, maxTilt) * -1;
            const rx = clamp((dy / (rect.height / 2)) * maxTilt, -maxTilt, maxTilt);
            card.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scaleOnHover})`;
            if (img) img.style.transform = `translateZ(${depthImg}px) scale(1.02)`;
            if (info) info.style.transform = `translateZ(${depthInfo}px)`;
            card.classList.add('is-tilting');
            raf = null;
        }

        card.addEventListener('mousemove', (e) => {
            lastX = e.clientX;
            lastY = e.clientY;
            if (!raf) raf = requestAnimationFrame(applyTilt);
        });

        card.addEventListener('mouseleave', () => {
            if (raf) { cancelAnimationFrame(raf); raf = null; }
            card.classList.remove('is-tilting');
            card.style.transform = '';
            if (img) img.style.transform = '';
            if (info) info.style.transform = '';
        });

        card.addEventListener('mouseenter', () => {
            card.classList.remove('reset');
        });
    });

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
            if (typeof contactForm.reset === 'function') contactForm.reset();
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            const headerHeight = header ? header.offsetHeight : 0;
            const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });
})();