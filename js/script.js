document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. LOADING SCREEN
    // ==========================================
    const loader = document.getElementById('loading-screen');
    window.addEventListener('load', () => {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
    });
    // Fallback jika window load terlalu lama
    setTimeout(() => { if(loader) loader.style.display = 'none'; }, 2000);

    // ==========================================
    // 2. TOGGLE DARK/LIGHT MODE
    // ==========================================
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const themeIcon = themeToggle.querySelector('i');

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            htmlElement.setAttribute('data-theme', 'light');
            themeIcon.className = 'fas fa-sun';
        } else {
            htmlElement.setAttribute('data-theme', 'dark');
            themeIcon.className = 'fas fa-moon';
        }
    });

    // ==========================================
    // 3. STICKY NAVBAR & NAVBAR COLOR CHANGE
    // ==========================================
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================================
    // 4. HAMBURGER MENU RESPONSIVE
    // ==========================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));

    // ==========================================
    // 5. SMOOTH SCROLLING WITH SPECIFIC OFFSET
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            const navHeight = navbar.offsetHeight;

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - navHeight + 10,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==========================================
    // 6. TYPING EFFECT (Hero Section)
    // ==========================================
    const typingText = document.getElementById('typing-text');
    const words = ["Web Developer", "Database Enthusiast", "UI/UX Designer"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 150;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 1500; // Pause di ujung teks kata
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Jeda sebelum mengetik kata baru
        }

        setTimeout(type, typeSpeed);
    }
    if(typingText) type();

    // ==========================================
    // 7. SCROLL REVEAL & ACTIVE MENU MONITOR
    // ==========================================
    const reveals = document.querySelectorAll('.reveal-fade-up');
    const sections = document.querySelectorAll('section');
    const statNumbers = document.querySelectorAll('.stat-number');
    let startedCounters = false;

    // Fungsi Counter Animasi Angka
    function startCounters() {
        statNumbers.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const speed = 40; // Semakin kecil semakin cepat
            const updateCount = () => {
                const count = +counter.innerText;
                const inc = Math.ceil(target / speed);
                if (count < target) {
                    counter.innerText = count + inc;
                    setTimeout(updateCount, 25);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    }

    function handleScrollLogic() {
        const scrollPos = window.scrollY + window.innerHeight * 0.75;
        const currentScroll = window.scrollY + navbar.offsetHeight + 40;

        // Reveal Scroll Animation
        reveals.forEach(reveal => {
            if (scrollPos > reveal.offsetTop) {
                reveal.classList.add('active');
                
                // Trigger counter saat section tentang saya mulai terlihat
                if(reveal.classList.contains('about-text') && !startedCounters) {
                    startCounters();
                    startedCounters = true;
                }
            }
        });

        // Active Menu Highlighting
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (currentScroll >= top && currentScroll < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if(link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });

        // Back To Top Display
        const backToTopBtn = document.getElementById('back-to-top');
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    }

    window.addEventListener('scroll', handleScrollLogic);
    handleScrollLogic(); // Run sekali di awal load

    // Back to top button action
    document.getElementById('back-to-top').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ==========================================
    // 8. RIPPLE EFFECT ON BUTTONS
    // ==========================================
    const rippleButtons = document.querySelectorAll('.btn-ripple');
    rippleButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // ==========================================
    // 9. LIGHT PARALLAX (Hero Section)
    // ==========================================
    const parallaxBg = document.querySelector('.parallax-bg');
    window.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth / 2 - e.pageX) / 50;
        const y = (window.innerHeight / 2 - e.pageY) / 50;
        if(parallaxBg) {
            parallaxBg.style.transform = `translate(${x}px, ${y}px)`;
        }
    });

    // ==========================================
    // 10. PREVENT DEFAULT FORM SUBMISSION
    // ==========================================
    const form = document.getElementById('portfolio-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Terima kasih! Pesan Anda berhasil disimulasikan terkirim.');
        form.reset();
    });
});