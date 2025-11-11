document.addEventListener("DOMContentLoaded", function() {

    // --- Canvas Background Animation ---
    const canvas = document.getElementById('cosmic-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let isDarkMode = document.body.classList.contains('dark-mode');
    let mouse = { x: null, y: null };
    const maxDistance = 150;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    window.addEventListener('mousemove', (event) => {
        mouse.x = event.x;
        mouse.y = event.y;
    });

    class Particle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.radius = Math.random() * 2 + 1;
            this.baseX = this.x;
            this.baseY = this.y;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = isDarkMode ? '#4CAF50' : '#ff5722';
            ctx.fill();
        }

        update() {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);
            let forceDirectionX = dx / distance;
            let forceDirectionY = dy / distance;
            let maxForce = 10;
            let strength = (1 - (distance / maxDistance)) * maxForce;
            let forceX = forceDirectionX * strength;
            let forceY = forceDirectionY * strength;

            if (distance < maxDistance) {
                this.x -= forceX;
                this.y -= forceY;
            } else {
                if (this.x !== this.baseX) {
                    let tempDx = this.x - this.baseX;
                    this.x -= tempDx / 10;
                }
                if (this.y !== this.baseY) {
                    let tempDy = this.y - this.baseY;
                    this.y -= tempDy / 10;
                }
            }
        }
    }

    function createParticles() {
        particles = [];
        const numParticles = (canvas.width * canvas.height) / 9000;
        for (let i = 0; i < numParticles; i++) {
            let x = Math.random() * canvas.width;
            let y = Math.random() * canvas.height;
            particles.push(new Particle(x, y));
        }
    }

    function connectParticles() {
        let opacityValue = 1;
        for (let a = 0; a < particles.length; a++) {
            for (let b = a; b < particles.length; b++) {
                let distance = ((particles[a].x - particles[b].x) ** 2) + ((particles[a].y - particles[b].y) ** 2);
                if (distance < (120 * 120)) {
                    opacityValue = 1 - (distance / (120 * 120));
                    ctx.strokeStyle = `rgba(${isDarkMode ? '60, 255, 120' : '255, 87, 34'}, ${opacityValue})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        connectParticles();
        particles.forEach(p => p.update());
        particles.forEach(p => p.draw());
    }

    // --- Dark Mode Functionality ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme) {
        body.classList.add(currentTheme);
        isDarkMode = currentTheme === 'dark-mode';
        if (isDarkMode) {
            themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
        }
    }

    themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        isDarkMode = body.classList.contains('dark-mode');
        let theme = isDarkMode ? 'dark-mode' : 'light-mode';
        themeToggleBtn.innerHTML = isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', theme);
        
        createParticles();
        animate();
    });
    
    // --- Header Scroll Effect & Smooth Scrolling ---
    const header = document.querySelector('.site-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - (header.offsetHeight),
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Scroll Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(element => {
        observer.observe(element);
    });

    // --- Community Feed Logic (Frontend only) ---
    const postsContainer = document.getElementById('posts-container');
    const submitPostBtn = document.getElementById('submit-post-btn');
    const postTextarea = document.getElementById('post-text');

    const DUMMY_POSTS = [
        { author: 'أحمد إبراهيم', date: 'منذ 5 دقائق', content: 'أيها الطلاب، تذكير بموعد المحاضرة القادمة يوم الأحد الساعة 7 مساءً. لا تنسوا مراجعة الفصل الأول!' },
        { author: 'طالبة ممتازة', date: 'منذ ساعتين', content: 'شكراً جزيلاً يا باشمهندس على الشرح الوافي للنظرية! فهمتها الآن تماماً.' }
    ];

    function renderPosts() {
        postsContainer.innerHTML = '';
        DUMMY_POSTS.forEach(post => {
            const postCard = document.createElement('div');
            postCard.className = 'post-card';
            postCard.innerHTML = `
                <div class="post-header">
                    <img src="./AHMED2.jpg" alt="صورة المستخدم" class="post-avatar">
                    <div class="post-info">
                        <span class="post-author">${post.author}</span>
                        <span class="post-date">${post.date}</span>
                    </div>
                </div>
                <p class="post-content">${post.content}</p>
                <div class="post-actions">
                    <span class="like-btn"><i class="fas fa-thumbs-up"></i> إعجاب</span>
                    <span class="comment-btn"><i class="fas fa-comment-dots"></i> تعليق</span>
                </div>
            `;
            postsContainer.appendChild(postCard);
        });
    }

    submitPostBtn.addEventListener('click', () => {
        const postContent = postTextarea.value;
        if (postContent.trim() === '') {
            alert('الرجاء كتابة محتوى المنشور!');
            return;
        }

        const newPost = { author: 'أنت (مستخدم)', date: 'الآن', content: postContent };
        DUMMY_POSTS.unshift(newPost);
        renderPosts();
        postTextarea.value = '';
        alert('تم نشر المحتوى بنجاح!');
    });

    // --- Leaderboard Logic (Frontend only) ---
    const leaderboardList = document.getElementById('leaderboard-list');

    const DUMMY_LEADERS = [
        { rank: 1, name: 'عمر عبد العزيز', score: '50/50' },
        { rank: 2, name: 'نور خالد', score: '49/50' },
        { rank: 3, name: 'يوسف أحمد', score: '45/50' },
        { rank: 4, name: 'فاطمة محمود', score: '40/50' },
        { rank: 5, name: 'كريم حسين', score: '38/50' }
    ];

    function renderLeaderboard() {
        leaderboardList.innerHTML = '';
        DUMMY_LEADERS.forEach(leader => {
            const item = document.createElement('div');
            item.className = 'leaderboard-item';
            item.innerHTML = `
                <span class="rank-number">${leader.rank}</span>
                <span class="leader-name">${leader.name}</span>
                <span class="leader-score">${leader.score}</span>
            `;
            leaderboardList.appendChild(item);
        });
    }

    // --- Course Booking Modal ---
    const modal = document.getElementById('booking-modal');
    const closeBtn = document.querySelector('.close-btn');
    const bookCourseBtns = document.querySelectorAll('.book-course-btn');
    const bookingForm = document.getElementById('booking-form');

    bookCourseBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.style.display = 'flex';
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('modal-name').value;
        const phone = document.getElementById('modal-phone').value;
        const email = document.getElementById('modal-email').value;
        const paymentMethod = document.getElementById('payment-method').value;

        alert(`تم استلام طلب حجزك بنجاح!
            الاسم: ${name}
            الهاتف: ${phone}
            البريد: ${email}
            طريقة الدفع: ${paymentMethod}
            سيتم التواصل معك قريباً لتأكيد الحجز والدفع.
        `);
        modal.style.display = 'none';
        bookingForm.reset();
    });

    // --- Initial Setup ---
    createParticles();
    animate();
    renderPosts();
    renderLeaderboard();
});