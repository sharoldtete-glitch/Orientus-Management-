document.addEventListener('DOMContentLoaded', function() {
    // 1. Initialize AOS (Animate on Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease',
            once: true,
            offset: 100
        });
    }

    // 2. Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('nav');
    if (hamburger && nav) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            nav.classList.toggle('active');
        });
    }

    // 3. Scroll animations (Fade-in)
    const animateElements = document.querySelectorAll('.service-card, .formation-card, .testimonial-card, .team-member, .value-card, .post-card');
    const animateOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    animateElements.forEach(element => animateOnScroll.observe(element));

    // 4. Optimized Stats counter animation
    const stats = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const countTo = parseInt(target.getAttribute('data-count'));
                const duration = 2000;
                let startTime = null;

                function updateCount(currentTime) {
                    if (!startTime) startTime = currentTime;
                    const progress = currentTime - startTime;
                    const currentCount = Math.min(Math.floor((progress / duration) * countTo), countTo);
                    target.textContent = currentCount;

                    if (progress < duration) {
                        window.requestAnimationFrame(updateCount);
                    } else {
                        target.textContent = countTo;
                    }
                }
                window.requestAnimationFrame(updateCount);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    stats.forEach(stat => statsObserver.observe(stat));

    // 5. Optimized Typing effect
    const typingElement = document.querySelector('.typing-effect');
    if (typingElement) {
        const text = typingElement.getAttribute('data-text');
        const typingSpeed = 100;
        let i = 0;
        typingElement.textContent = '';
        function typeWriter() {
            if (i < text.length) {
                typingElement.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, typingSpeed);
            }
        }
        typeWriter();
    }

    // 6. Optimized Parallax effect
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                const parallaxElements = document.querySelectorAll('.parallax');
                const scrollPosition = window.pageYOffset;
                parallaxElements.forEach(el => el.style.transform = `translateY(${scrollPosition * 0.4}px)`);
                ticking = false;
            });
            ticking = true;
        }
    });

    // 7. Centralized Form submission logic (Replaces all previous specific handlers)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;
            const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('error', 'shake');
                    setTimeout(() => input.classList.remove('shake'), 500);
                } else {
                    input.classList.remove('error');
                }
            });
            
            if (isValid) {
                form.classList.add('submitted');
                alert('Merci ! Votre message a bien été envoyé.');
                form.reset();
                form.classList.remove('submitted');
            }
        });
    });

    // 8. Interactive FAQ accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(faq => {
                const ans = faq.querySelector('.faq-answer');
                faq.classList.remove('active');
                ans.style.maxHeight = '0px';
            });
            if (!isActive) {
                item.classList.add('active');
                item.querySelector('.faq-answer').style.maxHeight = item.querySelector('.faq-answer').scrollHeight + 'px';
            }
        });
    });

    // 9. Filtering Logic (Formations & Blog)
    const applyFilter = (buttons, elements) => {
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.getAttribute('data-filter');
                elements.forEach(el => {
                    if (filter === 'all' || el.getAttribute('data-category') === filter) {
                        el.style.display = 'block';
                    } else {
                        el.style.display = 'none';
                    }
                });
            });
        });
    };
    applyFilter(document.querySelectorAll('.filter-btn'), document.querySelectorAll('.formation-card'));
    applyFilter(document.querySelectorAll('.blog-filter .filter-btn'), document.querySelectorAll('.post-card'));

    // 10. Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});