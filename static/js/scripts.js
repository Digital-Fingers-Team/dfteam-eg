// ============================================================
// سكريبتات فريق الأنامل الرقمية — متوافق مع التصميم الجديد
// ============================================================

// ------------------------------------------------------------
// 1) رسالة الترحيب (متوافقة مع auth.js)
// ------------------------------------------------------------
function updateWelcomeMessage() {
    const welcomeMessage = document.querySelector('.welcome-message');
    if (!welcomeMessage) return;

    let userData = null;
    try {
        userData =
            JSON.parse(sessionStorage.getItem('userData')) ||
            JSON.parse(localStorage.getItem('userData'));
    } catch (error) {
        console.log('لا توجد بيانات مستخدم مسجل');
    }

    if (userData && userData.loggedIn) {
        if (userData.role === 'قائد الفريق') {
            welcomeMessage.textContent = `مرحباً بك قائد فريق الأنامل الرقمية (${userData.name})`;
        } else {
            welcomeMessage.textContent = `مرحباً بك عضو فريق الأنامل الرقمية ${userData.name}`;
        }
    } else {
        welcomeMessage.textContent = 'مرحباً بكم في فريق الأنامل الرقمية';
    }
}
window.updateWelcomeMessage = updateWelcomeMessage;

// ------------------------------------------------------------
// 2) القائمة الجانبية (Sidebar) — تعمل على كل الأجهزة
// ------------------------------------------------------------
function initSideNav() {
    const sideNav = document.getElementById('sideNav');
    const closeNav = document.getElementById('closeNav');
    const menuBtn = document.getElementById('menuBtn');
    const navOverlay = document.getElementById('navOverlay');

    if (!sideNav || !menuBtn) return;

    function openSideNav() {
        sideNav.classList.add('open');
        if (navOverlay) navOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeSideNav() {
        sideNav.classList.remove('open');
        if (navOverlay) navOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    function toggleSideNav() {
        if (sideNav.classList.contains('open')) {
            closeSideNav();
        } else {
            openSideNav();
        }
    }

    if (closeNav) {
        closeNav.addEventListener('click', (e) => {
            e.preventDefault();
            closeSideNav();
        });
    }

    menuBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleSideNav();
    });

    if (navOverlay) {
        navOverlay.addEventListener('click', closeSideNav);
    }

    // منع إغلاق القائمة عند النقر داخلها
    sideNav.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    // إغلاق عند الضغط على Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeSideNav();
    });

    // إغلاق تلقائي عند تكبير الشاشة
    window.addEventListener('resize', () => {
        if (window.innerWidth > 992) {
            closeSideNav();
        }
    });

    // إغلاق عند النقر على أي رابط داخل القائمة
    sideNav.querySelectorAll('.side-nav-links a').forEach((link) => {
        link.addEventListener('click', () => {
            closeSideNav();
        });
    });
}

// ------------------------------------------------------------
// 3) تبديل الثيم (داكن / فاتح / بنفسجي) — متوافق مع CSS الجديد
// ------------------------------------------------------------
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    const themeIcon = themeToggle.querySelector('i');
    const themes = ['dark', 'light', 'purple'];
    let currentThemeIndex = 0;

    function applyTheme(index) {
        const theme = themes[index];
        document.body.setAttribute('data-theme', theme);

        // تغيير الأيقونة
        if (themeIcon) {
            if (theme === 'light') {
                themeIcon.className = 'fas fa-moon';
            } else if (theme === 'dark') {
                themeIcon.className = 'fas fa-sun';
            } else {
                themeIcon.className = 'fas fa-star';
            }
        }

        localStorage.setItem('theme', theme);
    }

    // تحميل الثيم المحفوظ
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme && themes.includes(savedTheme)) {
        currentThemeIndex = themes.indexOf(savedTheme);
    }
    applyTheme(currentThemeIndex);

    // تبديل الثيم عند النقر
    themeToggle.addEventListener('click', () => {
        currentThemeIndex = (currentThemeIndex + 1) % themes.length;
        applyTheme(currentThemeIndex);
    });
}

// ------------------------------------------------------------
// 4) تأثير التمرير على الهيدر
// ------------------------------------------------------------
function initHeaderScroll() {
    const header = document.querySelector('.main-header');
    if (!header) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

// ------------------------------------------------------------
// 5) تأثيرات الظهور عند التمرير (IntersectionObserver)
// ------------------------------------------------------------
function initScrollAnimations() {
    if (!('IntersectionObserver' in window)) return;

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const selectors = [
        '.stat-card',
        '.training-card',
        '.testimonial-card',
        '.leader-card',
        '.senior-card',
        '.event-card',
        '.announcement-card',
        '.faq-item',
        '.resource-card',
        '.project-card',
        '.service-card',
        '.timeline-content',
        '.member-card',
        '.member-details-card'
    ];

    document.querySelectorAll(selectors.join(',')).forEach((el) => {
        observer.observe(el);
    });
}

// ------------------------------------------------------------
// 6) Lazy Loading للصور
// ------------------------------------------------------------
function initLazyLoading() {
    if (!('IntersectionObserver' in window)) return;

    const imageObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                img.classList.remove('lazy');
                obs.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach((img) => {
        imageObserver.observe(img);
    });
}

// ------------------------------------------------------------
// 7) Smooth Scroll للروابط الداخلية
// ------------------------------------------------------------
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ------------------------------------------------------------
// 8) خلفية Canvas المتحركة (إذا لم تكن مهيأة في الصفحة)
// ------------------------------------------------------------
function initAnimatedBackground() {
    const canvas = document.getElementById('bgCanvas');
    if (!canvas || canvas.dataset.initialized === 'true') return;

    canvas.dataset.initialized = 'true';

    const ctx = canvas.getContext('2d');
    let w, h;
    let particles = [];
    const PARTICLE_COUNT = 85;
    const MAX_DIST = 160;

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,
            r: Math.random() * 1.8 + 0.6
        });
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);

        // خطوط بين الجزيئات
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < MAX_DIST) {
                    const alpha = (1 - dist / MAX_DIST) * 0.35;
                    ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
                    ctx.lineWidth = 0.6;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }

        // الجزيئات نفسها
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > w) p.vx *= -1;
            if (p.y < 0 || p.y > h) p.vy *= -1;

            ctx.fillStyle = 'rgba(34, 211, 238, 0.8)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
        }

        requestAnimationFrame(draw);
    }
    draw();
}

// ------------------------------------------------------------
// 9) تفعيل الأسئلة الشائعة (FAQ)
// ------------------------------------------------------------
function initFaq() {
    document.querySelectorAll('.faq-item').forEach((item) => {
        const question = item.querySelector('.faq-question');
        if (!question) return;

        question.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });
}

// ------------------------------------------------------------
// 10) فلترة المشاريع (إذا كانت الصفحة تحتوي على الفلتر)
// ------------------------------------------------------------
function initProjectsFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');
    const noMsg = document.getElementById('noProjects');

    if (!filterBtns.length || !cards.length) return;

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', function () {
            filterBtns.forEach((b) => b.classList.remove('active'));
            this.classList.add('active');

            const val = this.dataset.filter;
            let visible = 0;

            cards.forEach((c) => {
                if (val === 'all') {
                    c.style.display = 'flex';
                    visible++;
                } else {
                    const cats = c.dataset.category ? c.dataset.category.split(' ') : [];
                    if (cats.includes(val)) {
                        c.style.display = 'flex';
                        visible++;
                    } else {
                        c.style.display = 'none';
                    }
                }
            });

            if (noMsg) {
                noMsg.style.display = visible === 0 ? 'block' : 'none';
            }
        });
    });
}

// ------------------------------------------------------------
// التهيئة عند جاهزية الصفحة
// ------------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
    updateWelcomeMessage();
    initSideNav();
    initThemeToggle();
    initHeaderScroll();
    initScrollAnimations();
    initLazyLoading();
    initSmoothScroll();
    initAnimatedBackground();
    initFaq();
    initProjectsFilter();

    console.log('✅ تم تحميل سكريبتات فريق الأنامل الرقمية بنجاح');
});

// تحسين الأداء: تحديث عند تغيير حجم النافذة
window.addEventListener('resize', function () {
    // إغلاق القائمة الجانبية تلقائياً على الشاشات الكبيرة
    const sideNav = document.getElementById('sideNav');
    const navOverlay = document.getElementById('navOverlay');

    if (window.innerWidth > 992 && sideNav && sideNav.classList.contains('open')) {
        sideNav.classList.remove('open');
        if (navOverlay) navOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }
});