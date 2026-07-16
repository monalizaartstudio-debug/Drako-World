document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Header Scroll Effect & Mobile Menu ---
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.add('scrolled'); // keep it always kinda visible if desired, or remove to make transparent
            header.classList.remove('scrolled');
        }
    });

    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // --- Page Navigation Logic ---
    const allNavLinks = document.querySelectorAll('a[href^="#"]');
    const allPages = document.querySelectorAll('.page-section');

    allNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                // Hide all pages
                allPages.forEach(page => {
                    page.classList.remove('active-page');
                });
                
                // Show target page
                targetSection.classList.add('active-page');
                
                // Reset scroll position
                window.scrollTo(0, 0);
            }
        });
    });

    // --- 2. Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('[data-reveal]');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    };

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- 3. Dynamic Portfolio Generation ---
    // The user requested to automatically display images added later.
    // In plain JS without a backend, we define an array of filenames. 
    // The user can simply add new names here and drop the images in the folder.
    // If an image doesn't exist locally, it falls back to a stunning unsplash placeholder for demonstration.
    
    const bannerImages = [
        'assets/banners/banner-1.jpeg',
        'assets/banners/banner-2.jpeg'
    ];

    const logoImages = [
        'assets/logos/logo-1.jpeg',
        'assets/logos/logo-2.jpeg',
        'assets/logos/logo-3.jpeg',
        'assets/logos/logo-4.jpeg',
        'assets/logos/logo-5.jpeg',
        'assets/logos/logo-6.jpeg',
        'assets/logos/logo-7.jpeg'
    ];

    const stickerImages = [
        'assets/stickers/sticker-1.jpeg',
        'assets/stickers/sticker-2.jpeg',
        'assets/stickers/sticker-3.jpeg',
        'assets/stickers/sticker-4.jpeg'
    ];

    const stunningPlaceholders = [
        'https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop'
    ];

    const bannersGrid = document.getElementById('banners-grid');
    const logosGrid = document.getElementById('logos-grid');
    const stickersGrid = document.getElementById('stickers-grid');

    function populateGrid(images, gridElement) {
        if (!gridElement) return;
        images.forEach((imageName, index) => {
            const card = document.createElement('div');
            card.className = 'design-card';
            card.setAttribute('data-reveal', 'up');
            // Add slight delay based on index for staggered animation
            card.style.transitionDelay = `${index * 0.1}s`;

            card.innerHTML = `
                <div class="card-image-wrapper">
                    <img src="${imageName}" alt="Design ${index + 1}" 
                         onerror="this.onerror=null;this.src='${stunningPlaceholders[index % stunningPlaceholders.length]}';">
                    <div class="card-overlay">
                    </div>
                </div>
            `;
            gridElement.appendChild(card);
            // Observe new element
            revealObserver.observe(card);
        });
    }

    populateGrid(bannerImages, bannersGrid);
    populateGrid(logoImages, logosGrid);
    populateGrid(stickerImages, stickersGrid);

    // --- 4. WhatsApp Button Logic (Removed) ---
    // The new Links section uses standard <a href="..." target="_blank"> tags,
    // so no JavaScript is needed for them to work.

    // --- 5. Interactive Canvas Background Particles ---
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            // Neon colors pool
            const colors = ['#00f3ff', '#00ffff', '#80ffff', '#ffffff'];
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.alpha = Math.random() * 0.5 + 0.1;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
            if (this.y < 0) this.y = height;
            if (this.y > height) this.y = 0;
        }
        draw() {
            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particles = [];
        if(window.innerWidth <= 768) return; // Disable on mobile to save performance
        const particleCount = Math.min(window.innerWidth / 10, 100); // Responsive count
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }
    initParticles();

    function animateParticles() {
        if(window.innerWidth <= 768) return; // Disable on mobile to save performance
        
        ctx.clearRect(0, 0, width, height);
        
        // Draw connecting lines if close
        for(let i=0; i<particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            
            for(let j=i; j<particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx*dx + dy*dy);
                
                if (distance < 100) {
                    ctx.globalAlpha = 0.1 * (1 - distance/100);
                    ctx.strokeStyle = particles[i].color;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // --- 6. Mouse Parallax for Cards (Desktop only) ---
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            const cards = document.querySelectorAll('.design-card');
            cards.forEach(card => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left; // x position within the element.
                const y = e.clientY - rect.top;  // y position within the element.
                
                // Add a subtle gradient highlight following the mouse
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });
        });
    }

    // Trigger reveal once on load
    setTimeout(() => {
        revealElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('active');
            }
        });
    }, 100);

    // --- 7. Privacy & Anti-Screenshot / Anti-Download measures ---
    
    // Disable right click (Save Image As, etc.)
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });

    let isBlackout = false;
    
    function blackoutScreen() {
        if (isBlackout) return;
        isBlackout = true;
        
        const overlay = document.createElement('div');
        overlay.id = 'screenshot-blackout';
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100vw';
        overlay.style.height = '100vh';
        overlay.style.backgroundColor = 'black';
        overlay.style.zIndex = '999999';
        document.body.appendChild(overlay);
        
        // Auto-remove after 2.5 seconds if keyup is not detected
        setTimeout(() => {
            const el = document.getElementById('screenshot-blackout');
            if (el) {
                el.remove();
                isBlackout = false;
            }
        }, 2500);
    }

    // Disable keyboard shortcuts and blackout screen for screenshots
    document.addEventListener('keydown', (e) => {
        // Prevent F12, Ctrl+Shift+I (DevTools), Ctrl+Shift+J, Ctrl+U (View Source)
        if (e.key === 'F12' || 
           (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j')) ||
           (e.ctrlKey && (e.key === 'U' || e.key === 'u'))) {
            e.preventDefault();
        }
        
        // Prevent Ctrl+S (Save Page)
        if (e.ctrlKey && (e.key === 's' || e.key === 'S')) {
            e.preventDefault();
        }
        
        // Blackout on PrintScreen
        if (e.key === 'PrintScreen') {
            blackoutScreen();
            navigator.clipboard.writeText(''); // Attempt to clear clipboard
        }
        
        // Blackout on Win+Shift+S (Meta + Shift + S) or Mac Cmd+Shift+3/4/5
        if ((e.metaKey && e.shiftKey) || (e.ctrlKey && e.shiftKey && (e.key === 's' || e.key === 'S'))) {
            blackoutScreen();
        }
    });

    // Remove blackout on keyup
    document.addEventListener('keyup', (e) => {
        if (e.key === 'PrintScreen' || e.key === 'Meta' || e.key === 'Shift') {
            const overlay = document.getElementById('screenshot-blackout');
            if (overlay) {
                overlay.remove();
                isBlackout = false;
            }
        }
    });

});
