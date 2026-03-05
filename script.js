// Custom cursor
        const cursor = document.getElementById('cursor');
        const cursorRing = document.getElementById('cursorRing');
        let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

        document.addEventListener('mousemove', e => {
            mouseX = e.clientX; mouseY = e.clientY;
            cursor.style.left = mouseX - 6 + 'px';
            cursor.style.top = mouseY - 6 + 'px';
        });

        function animateRing() {
            ringX += (mouseX - ringX - 18) * 0.12;
            ringY += (mouseY - ringY - 18) * 0.12;
            cursorRing.style.left = ringX + 'px';
            cursorRing.style.top = ringY + 'px';
            requestAnimationFrame(animateRing);
        }
        animateRing();

        document.querySelectorAll('a, button, .skill-chip, .project-card').forEach(el => {
            el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
            el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
        });

        // Progress bar
        const progressBar = document.getElementById('progressBar');
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrollTop / docHeight) * 100;
            progressBar.style.width = progress + '%';
        });

        // Reveal on scroll
        const revealEls = document.querySelectorAll('.reveal');
        const observer = new IntersectionObserver(entries => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    setTimeout(() => entry.target.classList.add('visible'), 100);
                }
            });
        }, { threshold: 0.1 });
        revealEls.forEach(el => observer.observe(el));

        // Mobile menu
        function toggleMenu() {
            const menu = document.getElementById('mobileMenu');
            const ham = document.getElementById('hamburger');
            menu.classList.toggle('open');
            ham.classList.toggle('open');
        }

        // Smooth close on nav link click
        document.querySelectorAll('.nav-links a').forEach(a => {
            a.addEventListener('click', () => {
                document.getElementById('mobileMenu').classList.remove('open');
                document.getElementById('hamburger').classList.remove('open');
            });
        });

        // Form submit
        function handleSend() {
            const name = document.getElementById('nameInput').value.trim();
            const email = document.getElementById('emailInput').value.trim();
            const msg = document.getElementById('msgInput').value.trim();
            const note = document.getElementById('formNote');
            if (!name || !email || !msg) {
                note.style.color = 'var(--accent3)';
                note.textContent = '⚠ Please fill in all fields.';
                note.classList.add('show');
                setTimeout(() => note.classList.remove('show'), 3000);
                return;
            }
            note.style.color = 'var(--accent)';
            note.textContent = '✓ Message received! I\'ll get back to you soon.';
            note.classList.add('show');
            document.getElementById('nameInput').value = '';
            document.getElementById('emailInput').value = '';
            document.getElementById('msgInput').value = '';
            setTimeout(() => note.classList.remove('show'), 4000);
        }

        // Stagger reveal delays
        document.querySelectorAll('.skill-chip').forEach((el, i) => {
            el.style.transitionDelay = (i * 0.04) + 's';
        });
        document.querySelectorAll('.project-card').forEach((el, i) => {
            el.style.transitionDelay = (i * 0.1) + 's';
        });