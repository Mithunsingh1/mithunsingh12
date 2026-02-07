/**
 * Portfolio interaction manager
 * - removes duplicated observers/listeners
 * - throttles expensive work for smoother scrolling
 * - keeps all DOM interactions scoped inside a single module
 */
(() => {
    const root = document.documentElement;
    const presetTheme = localStorage.getItem('theme');
    if (presetTheme) {
        root.setAttribute('data-theme', presetTheme);
    }

    const state = {
        dom: {},
        testimonialIndex: 0,
        testimonialTimer: null,
        scrollTicking: false,
        prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    };

    document.addEventListener('DOMContentLoaded', init);

    function init() {
        cacheDom();
        initThemeToggle();
        initNavigation();
        initSmoothScroll();
        initGreeting();
        initCounters();
        initLiveClock();
        initParticles();
        initProjectFilter();
        initSkillBars();
        initSectionAnimations();
        initContactForm();
        initScrollTopButton();
        initScrollHandlers();
        initParallax();
        initPageLoadAnimation();
        initLazyImages();
        initCardInteractions();
        initTestimonials();
        initRippleEffect();
    }

    function cacheDom() {
        state.dom = {
            html: document.documentElement,
            body: document.body,
            themeToggle: document.getElementById('theme-toggle'),
            themeToggleNav: document.getElementById('theme-toggle-nav'),
            scrollProgress: document.getElementById('scroll-progress'),
            navbar: document.getElementById('navbar'),
            navLinks: document.querySelectorAll('.nav-link'),
            hamburger: document.getElementById('hamburger'),
            navMenu: document.getElementById('nav-menu'),
            greetingText: document.getElementById('greeting-text'),
            canvas: document.getElementById('particles-canvas'),
            contactForm: document.getElementById('contact-form'),
            shapes: document.querySelectorAll('.shape'),
            timeElement: document.getElementById('current-time'),
            scrollTopBtn: null
        };
    }

    // ===== Theme Toggle =====
    function initThemeToggle() {
        if (!state.dom.themeToggle && !state.dom.themeToggleNav) return;

        const savedTheme = localStorage.getItem('theme') || 'light';
        applyTheme(savedTheme);

        [state.dom.themeToggle, state.dom.themeToggleNav]
            .filter(Boolean)
            .forEach(toggle => toggle.addEventListener('click', handleThemeToggle));
    }

    function handleThemeToggle() {
        const currentTheme = state.dom.html.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);
    }

    function applyTheme(theme) {
        state.dom.html.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        document.querySelectorAll('.theme-toggle i, .theme-toggle-nav i').forEach(icon => {
            icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        });
    }

    // ===== Navigation =====
    function initNavigation() {
        const { hamburger, navMenu, navLinks } = state.dom;

        hamburger?.addEventListener('click', () => {
            navMenu?.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        navLinks?.forEach(link => {
            link.addEventListener('click', () => {
                navMenu?.classList.remove('active');
                hamburger?.classList.remove('active');
            });
        });
    }

    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', event => {
                const hash = anchor.getAttribute('href');
                const target = document.querySelector(hash);
                if (!target) return;

                event.preventDefault();
                const offset = target.offsetTop - 70;
                window.scrollTo({ top: offset, behavior: 'smooth' });
            });
        });
    }

    function updateActiveNavLink() {
        const { navLinks } = state.dom;
        if (!navLinks?.length) return;

        const scrollY = window.pageYOffset;
        document.querySelectorAll('section[id]').forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionBottom) {
                navLinks.forEach(link => {
                    const isActive = link.getAttribute('href') === `#${sectionId}`;
                    link.classList.toggle('active', isActive);
                });
            }
        });
    }

    // ===== Greeting Animation =====
    function initGreeting() {
        if (!state.dom.greetingText) return;
        setTimeout(() => {
            state.dom.greetingText.style.animation = 'wave 2s ease-in-out infinite';
        }, 500);
    }

    // ===== Stats Counter =====
    function initCounters() {
        const targets = document.querySelectorAll('.stat-card, .stat-item');
        if (!targets.length) return;

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const stat = entry.target.querySelector('.stat-number');
                if (!stat || stat.dataset.animated) return;

                const target = parseInt(stat.dataset.target, 10);
                const suffix = typeof stat.dataset.suffix !== 'undefined'
                    ? stat.dataset.suffix
                    : (target >= 100 ? '+' : '');

                animateCounter(stat, target, suffix);
                stat.dataset.animated = 'true';
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.5 });

        targets.forEach(target => observer.observe(target));
    }

    function animateCounter(element, target, suffix = '', duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);

        const timer = setInterval(() => {
            start += increment;
            const value = start >= target ? target : Math.floor(start);
            element.textContent = `${value}${suffix}`;

            if (value >= target) {
                clearInterval(timer);
            }
        }, 16);
    }

    // ===== Live Time =====
    function initLiveClock() {
        if (!state.dom.timeElement) return;
        updateTime();
        setInterval(updateTime, 1000);
    }

    function updateTime() {
        const { timeElement } = state.dom;
        if (!timeElement) return;

        const now = new Date();
        const pad = value => String(value).padStart(2, '0');
        timeElement.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    }

    // ===== Particles =====
    function initParticles() {
        const { canvas } = state.dom;
        if (!canvas || state.prefersReducedMotion) return;

        const ctx = canvas.getContext('2d');
        const particles = [];
        const count = window.innerWidth < 768 ? 25 : 50;

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class Particle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 3 + 1;
                this.speedX = Math.random() * 2 - 1;
                this.speedY = Math.random() * 2 - 1;
                this.opacity = Math.random() * 0.5 + 0.2;
            }

            update() {
                this.x = (this.x + this.speedX + canvas.width) % canvas.width;
                this.y = (this.y + this.speedY + canvas.height) % canvas.height;
            }

            draw() {
                ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        function initParticlesSet() {
            particles.length = 0;
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });
            requestAnimationFrame(animate);
        }

        initParticlesSet();
        animate();
    }

    // ===== Project Filter =====
    function initProjectFilter() {
        const buttons = document.querySelectorAll('.filter-btn');
        const cards = document.querySelectorAll('.project-card');
        if (!buttons.length || !cards.length) return;

        buttons.forEach(button => {
            button.addEventListener('click', () => {
                buttons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const filterValue = button.dataset.filter;
                cards.forEach(card => {
                    const matches = filterValue === 'all' || card.dataset.category === filterValue;
                    card.classList.toggle('hidden', !matches);
                    if (matches) {
                        card.style.animation = 'fadeInScale 0.6s ease';
                    }
                });
            });
        });
    }

    // ===== Skill Bars =====
    function initSkillBars() {
        const bars = document.querySelectorAll('.progress-bar');
        if (!bars.length) return;

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const bar = entry.target;
                bar.style.width = `${bar.dataset.progress}%`;
                observer.unobserve(bar);
            });
        }, { threshold: 0.5 });

        bars.forEach(bar => observer.observe(bar));
    }

    // ===== Intersection Animations =====
    function initSectionAnimations() {
        const elements = document.querySelectorAll('.project-card, .skill-category, .cert-card, .blog-card');
        if (!elements.length) return;

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        elements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            observer.observe(el);
        });
    }

    // ===== Contact Form =====
    function initContactForm() {
        if (!state.dom.contactForm) return;
        state.dom.contactForm.addEventListener('submit', event => {
            event.preventDefault();
            const formData = new FormData(state.dom.contactForm);
            const payload = Object.fromEntries(formData.entries());

            console.log('Form Data:', payload);
            alert('Thank you for your message! I will get back to you soon.');
            state.dom.contactForm.reset();
        });
    }

    // ===== Scroll To Top =====
    function initScrollTopButton() {
        const button = document.createElement('button');
        button.innerHTML = '<i class="fas fa-arrow-up"></i>';
        button.className = 'scroll-top-btn';
        button.style.cssText = `
            position: fixed;
            bottom: 90px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: #FF6B35;
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: none;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
            box-shadow: 0 4px 15px rgba(255, 107, 53, 0.4);
            transition: all 0.3s ease;
            z-index: 998;
        `;

        document.body.appendChild(button);
        state.dom.scrollTopBtn = button;

        button.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        button.addEventListener('mouseenter', () => {
            button.style.transform = 'scale(1.1)';
            button.style.background = '#E55A2B';
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = 'scale(1)';
            button.style.background = '#FF6B35';
        });
    }

    // ===== Scroll Handlers =====
    function initScrollHandlers() {
        updateScrollMetrics();
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', updateScrollMetrics);
    }

    function updateScrollMetrics() {
        state.scrollMax = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    }

    function handleScroll() {
        if (state.scrollTicking) return;
        state.scrollTicking = true;
        requestAnimationFrame(() => {
            updateScrollProgress();
            updateNavbarState();
            updateActiveNavLink();
            toggleScrollTopVisibility();
            state.scrollTicking = false;
        });
    }

    function updateScrollProgress() {
        const { scrollProgress } = state.dom;
        if (!scrollProgress || !state.scrollMax) return;
        const scrolled = (window.scrollY / state.scrollMax) * 100;
        scrollProgress.style.width = `${Math.min(scrolled, 100)}%`;
    }

    function updateNavbarState() {
        if (!state.dom.navbar) return;
        state.dom.navbar.classList.toggle('scrolled', window.scrollY > 50);
    }

    function toggleScrollTopVisibility() {
        if (!state.dom.scrollTopBtn) return;
        state.dom.scrollTopBtn.style.display = window.scrollY > 300 ? 'flex' : 'none';
    }

    // ===== Parallax =====
    function initParallax() {
        if (state.prefersReducedMotion) return;
        const shapes = state.dom.shapes;
        if (!shapes?.length) return;

        window.addEventListener('scroll', () => {
            if (window.innerWidth < 768) return;
            const offset = window.pageYOffset;
            shapes.forEach((shape, index) => {
                const speed = (index + 1) * 0.05;
                shape.style.transform = `translateY(${offset * speed}px) rotate(${offset * 0.02}deg)`;
            });
        }, { passive: true });
    }

    // ===== Page Load =====
    function initPageLoadAnimation() {
        window.addEventListener('load', () => {
            document.body.style.opacity = '0';
            setTimeout(() => {
                document.body.style.transition = 'opacity 0.5s ease';
                document.body.style.opacity = '1';
            }, 100);
        });
    }

    // ===== Lazy Images =====
    function initLazyImages() {
        if ('loading' in HTMLImageElement.prototype) {
            document.querySelectorAll('img[loading="lazy"]').forEach(img => {
                img.src = img.dataset.src || img.src;
            });
        } else {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
            document.body.appendChild(script);
        }
    }

    // ===== Card Interactions =====
    function initCardInteractions() {
        const serviceCards = document.querySelectorAll('.service-card');
        const statCards = document.querySelectorAll('.stat-card');

        const handleActive = cards => {
            cards.forEach(card => {
                card.addEventListener('click', () => {
                    cards.forEach(c => c.classList.remove('active'));
                    card.classList.add('active');
                });
            });
        };

        if (serviceCards.length) handleActive(serviceCards);
        if (statCards.length) handleActive(statCards);
    }

    // ===== Testimonials =====
    function initTestimonials() {
        const cards = document.querySelectorAll('.testimonial-card');
        const dots = document.querySelectorAll('.dot');
        if (!cards.length) return;

        const showTestimonial = index => {
            cards.forEach((card, i) => card.classList.toggle('active', i === index));
            dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
        };

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                state.testimonialIndex = index;
                showTestimonial(index);
                restartTestimonialTimer(showTestimonial);
            });
        });

        restartTestimonialTimer(showTestimonial);
    }

    function restartTestimonialTimer(showCb) {
        const cards = document.querySelectorAll('.testimonial-card');
        if (!cards.length) return;
        clearInterval(state.testimonialTimer);
        state.testimonialTimer = setInterval(() => {
            state.testimonialIndex = (state.testimonialIndex + 1) % cards.length;
            showCb(state.testimonialIndex);
        }, 5000);
    }

    // ===== Ripple Effect =====
    function initRippleEffect() {
        const style = document.createElement('style');
        style.textContent = `
            .btn, .filter-btn { position: relative; overflow: hidden; }
            .ripple {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple-animation 0.6s ease-out;
                pointer-events: none;
            }
            @keyframes ripple-animation {
                to { transform: scale(4); opacity: 0; }
            }
        `;
        document.head.appendChild(style);

        document.querySelectorAll('.btn, .filter-btn').forEach(button => {
            button.addEventListener('click', event => {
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
            });
        });
    }
})();

