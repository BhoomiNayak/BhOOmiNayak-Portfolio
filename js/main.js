/* ============================================
   Main JS - GSAP, Lenis, ScrollTrigger
   ============================================ */

// Wait for DOM
document.addEventListener('DOMContentLoaded', () => {

    // ---- Lenis Smooth Scroll ----
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        smoothTouch: false,
        touchMultiplier: 2
    });

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    // ---- Register ScrollTrigger ----
    gsap.registerPlugin(ScrollTrigger);

    // ---- Scroll Progress Bar ----
    const scrollProgress = document.getElementById('scroll-progress');
    function updateScrollProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        scrollProgress.style.width = scrollPercent + '%';
    }
    window.addEventListener('scroll', updateScrollProgress);

    // ---- Navbar: hide on scroll down, show on scroll up ----
    const navbar = document.getElementById('navbar');
    let lastScrollY = 0;
    let ticking = false;

    function updateNavbar() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (currentScrollY > 300) {
            if (currentScrollY > lastScrollY) {
                navbar.classList.add('hidden');
            } else {
                navbar.classList.remove('hidden');
            }
        } else {
            navbar.classList.remove('hidden');
        }

        lastScrollY = currentScrollY;
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    });

    // ---- Navbar: Pill highlight slider ----
    const navHighlight = document.getElementById('nav-highlight');
    const navLinksContainer = document.querySelector('.nav-pill');
    const navItems = document.querySelectorAll('.nav-links a');

    function moveHighlight(target) {
        if (!target || !navHighlight || !navLinksContainer) return;
        const pillRect = navLinksContainer.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();
        
        navHighlight.style.left = (targetRect.left - pillRect.left) + 'px';
        navHighlight.style.width = targetRect.width + 'px';
        navHighlight.classList.add('visible');
    }

    function clearHighlight() {
        // Move to active link or hide
        const activeLink = document.querySelector('.nav-links a.active');
        if (activeLink) {
            moveHighlight(activeLink);
        } else {
            navHighlight.classList.remove('visible');
        }
    }

    navItems.forEach(item => {
        item.addEventListener('mouseenter', () => moveHighlight(item));
    });
    navLinksContainer && navLinksContainer.addEventListener('mouseleave', clearHighlight);

    // ---- Mobile nav toggle ----
    const navToggle = document.getElementById('nav-toggle');
    const navPill = document.querySelector('.nav-pill');
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navPill.classList.toggle('open');
    });
    // Close nav when link clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navPill.classList.remove('open');
        });
    });

    // ---- Hero Title Rotation ----
    const titleWords = document.querySelectorAll('.title-word');
    let currentTitle = 0;
    setInterval(() => {
        titleWords[currentTitle].classList.remove('active');
        titleWords[currentTitle].style.transform = 'translateY(-100%)';
        titleWords[currentTitle].style.opacity = '0';
        currentTitle = (currentTitle + 1) % titleWords.length;
        titleWords[currentTitle].style.transform = 'translateY(100%)';
        // Force reflow
        void titleWords[currentTitle].offsetWidth;
        titleWords[currentTitle].classList.add('active');
        titleWords[currentTitle].style.transform = 'translateY(0)';
        titleWords[currentTitle].style.opacity = '1';
    }, 2500);

    // ---- GSAP Scroll Reveal Animations ----
    // Reveal elements on scroll
    const revealElements = document.querySelectorAll('.reveal-up');
    revealElements.forEach((el, i) => {
        // Skip hero elements (they use CSS animation)
        if (el.closest('.hero')) return;
        
        gsap.fromTo(el,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    end: 'top 50%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });

    // ---- Staggered Project Cards ----
    gsap.fromTo('.project-card',
        { y: 60, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.projects-grid',
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        }
    );

    // ---- Timeline items stagger ----
    gsap.fromTo('.timeline-item',
        { x: -30, opacity: 0 },
        {
            x: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.timeline',
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        }
    );

    // ---- Connect links stagger ----
    gsap.fromTo('.connect-link',
        { y: 30, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.connect-links',
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        }
    );

    // ---- Hero parallax on decorative elements ----
    gsap.to('.circle-1', {
        y: -60,
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        }
    });
    gsap.to('.circle-2', {
        y: -40,
        x: 20,
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        }
    });
    gsap.to('.circle-3', {
        y: -80,
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        }
    });

    // ---- Active nav link on scroll ----
    const sections = document.querySelectorAll('section[id]');
    const navLinksAll = document.querySelectorAll('.nav-links a');

    function setActiveNav() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 200;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinksAll.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
                // Move highlight to active item if not hovering
                if (!navLinksContainer.matches(':hover')) {
                    moveHighlight(link);
                }
            }
        });
    }
    window.addEventListener('scroll', setActiveNav);

    // ---- Smooth scroll for nav links ----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                lenis.scrollTo(target, { offset: -80 });
            }
        });
    });

}); // End DOMContentLoaded
