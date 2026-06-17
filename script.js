/* ============================================
   PRABODH BHAROSE — Personal Website
   Premium Interactions — ALIVE Edition
   ============================================ */

(function () {
    'use strict';

    // ── Scroll Progress Bar ──
    const scrollProgress = document.createElement('div');
    scrollProgress.className = 'scroll-progress';
    document.body.prepend(scrollProgress);

    function updateScrollProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? scrollTop / docHeight : 0;
        scrollProgress.style.transform = `scaleX(${progress})`;
    }

    // ── Cursor Glow ──
    const cursorGlow = document.getElementById('cursorGlow');
    let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
    let glowX = mouseX, glowY = mouseY;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursorGlow() {
        glowX += (mouseX - glowX) * 0.06;
        glowY += (mouseY - glowY) * 0.06;
        if (cursorGlow) {
            cursorGlow.style.left = glowX + 'px';
            cursorGlow.style.top = glowY + 'px';
        }
        requestAnimationFrame(animateCursorGlow);
    }
    animateCursorGlow();

    // ── Ambient Floating Orbs ──
    function createAmbientOrbs() {
        const sections = document.querySelectorAll('.expertise, .impact, .architecture, .arsenal, .philosophy, .future, .contact');
        sections.forEach((section, i) => {
            section.style.position = 'relative';
            section.style.overflow = 'hidden';

            const orb1 = document.createElement('div');
            orb1.className = 'ambient-orb ambient-orb-' + ((i % 3) + 1);
            orb1.style.top = (Math.random() * 60 + 10) + '%';
            orb1.style.left = i % 2 === 0 ? '-10%' : '70%';
            orb1.style.animationDelay = (i * -3) + 's';
            section.appendChild(orb1);

            if (i % 2 === 0) {
                const orb2 = document.createElement('div');
                orb2.className = 'ambient-orb ambient-orb-' + (((i + 1) % 3) + 1);
                orb2.style.top = (Math.random() * 40 + 30) + '%';
                orb2.style.right = '-5%';
                orb2.style.animationDelay = (i * -5) + 's';
                section.appendChild(orb2);
            }
        });
    }
    createAmbientOrbs();

    // ── Add card-glow divs to all glass-cards ──
    document.querySelectorAll('.glass-card').forEach(card => {
        const glow = document.createElement('div');
        glow.className = 'card-glow';
        card.appendChild(glow);

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            glow.style.left = x + 'px';
            glow.style.top = y + 'px';
        });
    });

    // ── Section Dividers ──
    function addSectionDividers() {
        const sections = document.querySelectorAll('.expertise, .impact, .architecture, .arsenal, .philosophy, .future');
        sections.forEach(section => {
            const divider = document.createElement('div');
            divider.className = 'section-divider';
            section.parentNode.insertBefore(divider, section);
        });
    }
    addSectionDividers();

    // ── Navigation ──
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');

    let lastScrollY = 0;
    let navHidden = false;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        updateScrollProgress();

        if (scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        if (scrollY > lastScrollY && scrollY > 200 && !navHidden) {
            nav.style.transform = 'translateY(-100%)';
            navHidden = true;
        } else if (scrollY < lastScrollY && navHidden) {
            nav.style.transform = 'translateY(0)';
            navHidden = false;
        }
        lastScrollY = scrollY;
    }, { passive: true });

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ── Scroll Reveal with Stagger ──
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Find sibling index for stagger
                const parent = entry.target.parentElement;
                const siblings = parent ? parent.querySelectorAll('.reveal-up, .reveal-scale') : [];
                let sibIndex = 0;
                siblings.forEach((sib, i) => {
                    if (sib === entry.target) sibIndex = i;
                });

                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, sibIndex * 100);

                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -80px 0px'
    });

    document.querySelectorAll('.reveal-up, .reveal-scale').forEach(el => revealObserver.observe(el));

    // ── Architecture Layers Reveal ──
    const archLayers = document.querySelectorAll('.arch-layer');
    const archObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                document.querySelectorAll('.arch-layer').forEach((layer, i) => {
                    setTimeout(() => {
                        layer.classList.add('visible');
                    }, i * 250);
                });
                archObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    if (archLayers.length > 0) archObserver.observe(archLayers[0]);

    // ── Counter Animation ──
    const counterElements = document.querySelectorAll('[data-count]');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counterElements.forEach(el => counterObserver.observe(el));

    function animateCounter(element) {
        const target = parseInt(element.dataset.count);
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Spring-like ease
            const eased = 1 - Math.pow(1 - progress, 5);
            element.textContent = Math.round(eased * target);
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    }

    // ── Magnetic Buttons ──
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    const isTouchDevice = 'ontouchstart' in window;

    if (!isTouchDevice) {
        magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
                btn.style.transition = 'transform 0.15s ease';
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0)';
                btn.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
            });
        });
    }

    // ── Tilt Effect for Cards ──
    if (!isTouchDevice) {
        document.querySelectorAll('[data-tilt]').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `
                    perspective(800px)
                    rotateY(${x * 8}deg)
                    rotateX(${-y * 8}deg)
                    translateY(-8px)
                    scale(1.01)
                `;
                card.style.transition = 'transform 0.15s ease';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(800px) rotateY(0) rotateX(0) translateY(0) scale(1)';
                card.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
            });
        });
    }

    // ── Hero Canvas — Enhanced Particle Network ──
    const canvas = document.getElementById('heroCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        let animFrame;
        let time = 0;

        function resizeCanvas() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = canvas.offsetWidth;
            height = canvas.offsetHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.scale(dpr, dpr);
        }

        class Particle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.baseVx = (Math.random() - 0.5) * 0.4;
                this.baseVy = (Math.random() - 0.5) * 0.4;
                this.vx = this.baseVx;
                this.vy = this.baseVy;
                this.radius = Math.random() * 2.5 + 0.5;
                this.baseOpacity = Math.random() * 0.5 + 0.15;
                this.opacity = this.baseOpacity;
                this.hue = Math.random() < 0.4 ? 210 : Math.random() < 0.7 ? 270 : 190;
                this.saturation = 80 + Math.random() * 20;
                this.pulseSpeed = 0.5 + Math.random() * 2;
                this.pulseOffset = Math.random() * Math.PI * 2;
            }

            update(t) {
                // Pulsing opacity
                this.opacity = this.baseOpacity + Math.sin(t * this.pulseSpeed + this.pulseOffset) * 0.1;

                // Mouse repulsion
                const dx = this.x - mouseX;
                const dy = this.y - (mouseY + window.scrollY);
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 250 && dist > 0) {
                    const force = (250 - dist) / 250;
                    this.vx += (dx / dist) * force * 0.3;
                    this.vy += (dy / dist) * force * 0.3;
                }

                // Return to base velocity
                this.vx += (this.baseVx - this.vx) * 0.02;
                this.vy += (this.baseVy - this.vy) * 0.02;

                this.x += this.vx;
                this.y += this.vy;

                // Wrap
                if (this.x < -20) this.x = width + 20;
                if (this.x > width + 20) this.x = -20;
                if (this.y < -20) this.y = height + 20;
                if (this.y > height + 20) this.y = -20;
            }

            draw() {
                // Glow effect
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius * 3, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${this.hue}, ${this.saturation}%, 60%, ${this.opacity * 0.15})`;
                ctx.fill();

                // Core
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${this.hue}, ${this.saturation}%, 65%, ${this.opacity})`;
                ctx.fill();
            }
        }

        function initParticles() {
            const count = Math.min(120, Math.floor(width * height / 10000));
            particles = [];
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        }

        function drawConnections() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 180) {
                        const opacity = (1 - dist / 180) * 0.12;
                        const midHue = (particles[i].hue + particles[j].hue) / 2;

                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `hsla(${midHue}, 80%, 55%, ${opacity})`;
                        ctx.lineWidth = 0.6;
                        ctx.stroke();
                    }
                }
            }
        }

        function animate() {
            time += 0.01;
            ctx.clearRect(0, 0, width, height);

            particles.forEach(p => {
                p.update(time);
                p.draw();
            });

            drawConnections();
            animFrame = requestAnimationFrame(animate);
        }

        resizeCanvas();
        initParticles();
        animate();

        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                resizeCanvas();
                initParticles();
            }, 200);
        });

        // Pause when off screen
        const heroSection = document.getElementById('hero');
        const heroObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                if (!animFrame) animate();
            } else {
                if (animFrame) {
                    cancelAnimationFrame(animFrame);
                    animFrame = null;
                }
            }
        }, { threshold: 0 });
        heroObserver.observe(heroSection);
    }

    // ── Typewriter Effect for Hero ──
    function typewriterEffect() {
        const heroLines = document.querySelectorAll('.hero-line');
        if (heroLines.length < 2) return;

        const secondLine = heroLines[1];
        const gradientSpan = secondLine.querySelector('.text-gradient');
        if (!gradientSpan) return;

        const fullText = gradientSpan.textContent;
        gradientSpan.textContent = '';

        // Add cursor
        const cursor = document.createElement('span');
        cursor.className = 'typewriter-cursor';
        gradientSpan.appendChild(cursor);

        let charIndex = 0;
        const delay = 1200; // Wait before typing

        setTimeout(() => {
            const typeInterval = setInterval(() => {
                if (charIndex < fullText.length) {
                    // Insert text before cursor
                    const textNode = document.createTextNode(fullText[charIndex]);
                    gradientSpan.insertBefore(textNode, cursor);
                    charIndex++;
                } else {
                    clearInterval(typeInterval);
                    // Remove cursor after typing
                    setTimeout(() => {
                        cursor.style.animation = 'none';
                        cursor.style.opacity = '0';
                        cursor.style.transition = 'opacity 0.5s ease';
                    }, 2000);
                }
            }, 80);
        }, delay);
    }

    // ── Hero Animation ──
    function animateHero() {
        const heroContent = document.querySelector('.hero-content');
        if (!heroContent) return;

        const revealEls = heroContent.querySelectorAll('.reveal-up');
        revealEls.forEach((el, i) => {
            setTimeout(() => {
                el.classList.add('revealed');
            }, 200 + i * 180);
        });

        // Start typewriter after headline reveals
        setTimeout(typewriterEffect, 600);
    }

    // ── Smooth Anchor Scrolling ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'));
                window.scrollTo({
                    top: target.getBoundingClientRect().top + window.scrollY - navHeight,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ── Parallax on Hero ──
    const heroGradient = document.querySelector('.hero-gradient');
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (heroGradient && scrollY < window.innerHeight) {
            heroGradient.style.transform = `translateY(${scrollY * 0.35}px)`;
            heroGradient.style.opacity = 1 - scrollY / (window.innerHeight * 0.8);
        }
    }, { passive: true });

    // ── Active Nav Link ──
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 200) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    }, { passive: true });

    // ── Initialize on Load ──
    window.addEventListener('load', () => {
        document.body.classList.remove('loading');
        updateScrollProgress();
        setTimeout(animateHero, 100);
    });

    // ── System Override — Theme Toggle ──
    const sysTerminal = document.getElementById('sysTerminal');
    const sysTerminalBody = document.getElementById('sysTerminalBody');
    const themeRipple = document.getElementById('themeRipple');
    const themeToggle = document.getElementById('themeToggle');
    const themeToggleMobile = document.getElementById('themeToggleMobile');

    let isTransitioning = false;
    let currentTheme = localStorage.getItem('pb-theme') || 'dark';

    // Apply saved theme on load (instant, no animation)
    if (currentTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
    }

    // Terminal lines for dark → light
    const darkToLightLines = [
        { text: '<span class="term-prompt">$</span> <span class="term-cmd">sudo theme --override light</span>', delay: 0 },
        { text: '<span class="term-info">[SYS]</span> Authenticating root access...', delay: 300 },
        { text: '<span class="term-info">[SYS]</span> Compiling 2,847 style tokens...', delay: 600 },
        { text: '<span class="term-warn">[GPU]</span> Recalculating color space matrices...', delay: 900 },
        { text: '<span class="term-info">[CSS]</span> Injecting light photons into DOM...', delay: 1200 },
        { text: '<span class="term-success">[OK]</span> <span class="term-cmd">Theme override: LIGHT activated</span>', delay: 1600 },
        { text: '<span class="term-hash">// 0x4C494748 → rendered in 0.8s</span>', delay: 1900 },
    ];

    // Terminal lines for light → dark
    const lightToDarkLines = [
        { text: '<span class="term-prompt">$</span> <span class="term-cmd">sudo theme --restore dark</span>', delay: 0 },
        { text: '<span class="term-info">[SYS]</span> Reversing photon injection...', delay: 300 },
        { text: '<span class="term-info">[SYS]</span> Recompiling 2,847 dark tokens...', delay: 600 },
        { text: '<span class="term-warn">[GPU]</span> Restoring dark matter shader...', delay: 900 },
        { text: '<span class="term-info">[CSS]</span> Absorbing excess luminance...', delay: 1200 },
        { text: '<span class="term-success">[OK]</span> <span class="term-cmd">Theme restored: DARK activated</span>', delay: 1600 },
        { text: '<span class="term-hash">// 0x4441524B → rendered in 0.6s</span>', delay: 1900 },
    ];

    function triggerThemeSwitch(buttonEl) {
        if (isTransitioning) return;
        isTransitioning = true;

        const goingLight = currentTheme === 'dark';
        const lines = goingLight ? darkToLightLines : lightToDarkLines;

        // Get button position for ripple origin
        const btnRect = buttonEl.getBoundingClientRect();
        const rippleX = ((btnRect.left + btnRect.width / 2) / window.innerWidth) * 100;
        const rippleY = ((btnRect.top + btnRect.height / 2) / window.innerHeight) * 100;

        // Show terminal
        sysTerminalBody.innerHTML = '';
        sysTerminal.classList.add('active');

        // Type lines into terminal
        lines.forEach((line, i) => {
            setTimeout(() => {
                const lineEl = document.createElement('div');
                lineEl.className = 'term-line';
                lineEl.innerHTML = line.text;
                lineEl.style.animationDelay = '0s';
                sysTerminalBody.appendChild(lineEl);
                // Auto-scroll
                sysTerminalBody.scrollTop = sysTerminalBody.scrollHeight;
            }, line.delay);
        });

        // After terminal finishes, trigger the ripple
        const rippleDelay = 2100;

        setTimeout(() => {
            // Set ripple position
            themeRipple.style.setProperty('--ripple-x', rippleX + '%');
            themeRipple.style.setProperty('--ripple-y', rippleY + '%');

            // Set ripple color (the TARGET theme's bg color)
            if (goingLight) {
                themeRipple.style.background = '#F8F7F4';
            } else {
                themeRipple.style.background = '#050505';
            }

            // Create glitch overlay
            const glitch = document.createElement('div');
            glitch.className = 'theme-glitch active';
            document.body.appendChild(glitch);

            // Expand ripple
            themeRipple.classList.remove('collapsing');
            themeRipple.classList.add('expanding');

            // Midway through ripple, apply the actual theme
            setTimeout(() => {
                if (goingLight) {
                    document.documentElement.setAttribute('data-theme', 'light');
                    currentTheme = 'light';
                } else {
                    document.documentElement.removeAttribute('data-theme');
                    currentTheme = 'dark';
                }
                localStorage.setItem('pb-theme', currentTheme);

                // Update particle colors for the canvas
                updateCanvasForTheme();
            }, 350);

            // After ripple fully expands, clean up
            setTimeout(() => {
                // Remove ripple
                themeRipple.classList.remove('expanding');
                themeRipple.style.clipPath = 'circle(0% at 50% 50%)';

                // Remove glitch
                glitch.remove();

                // Hide terminal
                sysTerminal.classList.remove('active');

                isTransitioning = false;
            }, 900);

        }, rippleDelay);
    }

    // Attach to both desktop and mobile toggles
    if (themeToggle) {
        themeToggle.addEventListener('click', () => triggerThemeSwitch(themeToggle));
    }
    if (themeToggleMobile) {
        themeToggleMobile.addEventListener('click', () => triggerThemeSwitch(themeToggleMobile));
    }

    // Update canvas particle colors when theme changes
    function updateCanvasForTheme() {
        // The particles will naturally adapt since they use hsla
        // But we can adjust opacity/brightness for light mode
        if (typeof particles !== 'undefined' && particles.length) {
            particles.forEach(p => {
                if (currentTheme === 'light') {
                    p.baseOpacity = Math.random() * 0.35 + 0.1;
                    p.saturation = 70 + Math.random() * 20;
                } else {
                    p.baseOpacity = Math.random() * 0.5 + 0.15;
                    p.saturation = 80 + Math.random() * 20;
                }
            });
        }
    }

    // ── Console Signature ──
    console.log(
        '%c⚡ Prabodh Bharose — Senior Backend Engineer & Tech Lead',
        'color: #007AFF; font-size: 16px; font-weight: bold; font-family: "Inter", sans-serif;'
    );
    console.log(
        '%cBuilding Enterprise Systems That Scale.',
        'color: #6E56CF; font-size: 12px; font-family: "Inter", sans-serif;'
    );
    console.log(
        '%c// Try the >_ toggle in the navbar for a System Override 🔥',
        'color: #00C853; font-size: 11px; font-family: "Inter", sans-serif;'
    );

})();
