// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    } else {
        navbar.style.background = '#fff';
    }
});

// Form submission
document.querySelector('.contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    this.reset();
});

// CTA button click
document.querySelector('.cta-button').addEventListener('click', function () {
    document.querySelector('#journey').scrollIntoView({
        behavior: 'smooth'
    });
});

// ===== Animation Observer =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards for animation
document.querySelectorAll('.skill-card, .project-card, .journey-item').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ===== Dark/Light Mode Toggle =====
const themeSwitch = document.getElementById('themeSwitch');
if (themeSwitch) {
    themeSwitch.addEventListener('click', function () {
        document.body.classList.toggle('dark-mode');

        if (document.body.classList.contains('dark-mode')) {
            themeSwitch.textContent = '☀️ Light Mode';
            localStorage.setItem('theme', 'dark');
        } else {
            themeSwitch.textContent = '🌙 Dark Mode';
            localStorage.setItem('theme', 'light');
        }
    });

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeSwitch.textContent = '☀️ Light Mode';
    }
}

// ===== Mobile Menu Functionality =====
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', function () {
        navMenu.classList.toggle('active');
        mobileMenuBtn.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
    });
}

// Close mobile menu when clicking on links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function () {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            mobileMenuBtn.textContent = '☰';
        }
    });
});



// ===== Blog Section Animations =====
const blogObserver = new IntersectionObserver(function (entries) {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Stagger animation for blog cards
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 200);
        }
    });
}, { threshold: 0.1 });

// Observe blog cards
document.querySelectorAll('.blog-card').forEach(card => {
    blogObserver.observe(card);
});

// ===== Typing Animation for Hero Section =====
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';

    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Initialize typing animation when page loads
window.addEventListener('load', function () {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 120);
    }
});

// ===== Scroll Animations for Sections =====
const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeInUp');
        }
    });
}, { threshold: 0.2 });

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    sectionObserver.observe(section);
});

// ===== Parallax Scrolling Effect =====
window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero');

    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===== Counter Animation for Stats =====
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + '+';
        }
    }, 16);
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statElement = entry.target.querySelector('h4');
            if (statElement && statElement.textContent.includes('100')) {
                animateCounter(statElement, 100);
            }
        }
    });
}, { threshold: 1 });

// Observe stats section
const statsSection = document.querySelector('.business-stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// ===== Page Loader Animation =====
function showPageLoader() {
    const loader = document.createElement('div');
    loader.id = 'pageLoader';
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #000;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        color: white;
        font-size: 1.5rem;
    `;
    loader.innerHTML = 'MIN KHANT';
    document.body.appendChild(loader);

    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            if (loader.parentNode) {
                loader.remove();
            }
        }, 500);
    }, 1500);
}

// Show loader on page load
showPageLoader();


// ===== Blog Management System =====
class BlogManager {
    constructor() {
        this.posts = JSON.parse(localStorage.getItem('blogPosts')) || this.getDefaultPosts();
        this.init();
    }

    getDefaultPosts() {
        return [
            {
                id: 1,
                title: "NOFAP Journey - Self Discipline",
                content: "Sharing my experience with NOFAP and how it improved my focus and productivity...",
                tags: ["Self-Improvement", "Discipline"],
                date: "March 2024",
                readTime: "3 min read"
            },
            {
                id: 2,
                title: "Python Learning Experience",
                content: "My journey learning Python programming and building AI projects...",
                tags: ["Programming", "Python"],
                date: "February 2024",
                readTime: "5 min read"
            }
        ];
    }

    init() {
        this.renderPosts();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Add Blog Button
        document.getElementById('addBlogBtn').addEventListener('click', () => {
            this.openModal();
        });

        // Modal Close
        document.querySelector('.close').addEventListener('click', () => {
            this.closeModal();
        });

        // Form Submission
        document.getElementById('blogForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.savePost();
        });

        // Click outside modal to close
        window.addEventListener('click', (e) => {
            const modal = document.getElementById('blogModal');
            if (e.target === modal) {
                this.closeModal();
            }
        });
    }

    openModal(editPost = null) {
        const modal = document.getElementById('blogModal');
        const form = document.getElementById('blogForm');

        if (editPost) {
            document.getElementById('blogTitle').value = editPost.title;
            document.getElementById('blogContent').value = editPost.content;
            document.getElementById('blogTags').value = editPost.tags.join(', ');
            form.dataset.editId = editPost.id;
        } else {
            form.reset();
            delete form.dataset.editId;
        }

        modal.style.display = 'block';
    }

    closeModal() {
        document.getElementById('blogModal').style.display = 'none';
    }

    savePost() {
        const form = document.getElementById('blogForm');
        const title = document.getElementById('blogTitle').value;
        const content = document.getElementById('blogContent').value;
        const tags = document.getElementById('blogTags').value.split(',').map(tag => tag.trim());

        const postData = {
            id: form.dataset.editId ? parseInt(form.dataset.editId) : Date.now(),
            title,
            content,
            tags,
            date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
            readTime: this.calculateReadTime(content)
        };

        if (form.dataset.editId) {
            // Edit existing post
            const index = this.posts.findIndex(post => post.id === parseInt(form.dataset.editId));
            this.posts[index] = postData;
        } else {
            // Add new post
            this.posts.unshift(postData);
        }

        this.saveToLocalStorage();
        this.renderPosts();
        this.closeModal();

        showNotification('Blog post saved successfully!', 'success');
    }

    calculateReadTime(content) {
        const wordsPerMinute = 200;
        const wordCount = content.split(/\s+/).length;
        const readTime = Math.ceil(wordCount / wordsPerMinute);
        return `${readTime} min read`;
    }

    editPost(postId) {
        const post = this.posts.find(p => p.id === postId);
        if (post) {
            this.openModal(post);
        }
    }

    deletePost(postId) {
        if (confirm('Are you sure you want to delete this post?')) {
            this.posts = this.posts.filter(post => post.id !== postId);
            this.saveToLocalStorage();
            this.renderPosts();
            showNotification('Post deleted successfully!', 'success');
        }
    }

    saveToLocalStorage() {
        localStorage.setItem('blogPosts', JSON.stringify(this.posts));
    }

    renderPosts() {
        const container = document.getElementById('blogPostsContainer');
        container.innerHTML = '';

        this.posts.forEach(post => {
            const postElement = this.createPostElement(post);
            container.appendChild(postElement);
        });
    }

    createPostElement(post) {
        const postDiv = document.createElement('div');
        postDiv.className = 'blog-card';
        postDiv.innerHTML = `
            <div class="blog-icon">📝</div>
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <div class="blog-meta">
                <span class="blog-date">${post.date}</span>
                <span class="blog-read-time">${post.readTime}</span>
            </div>
            <div class="blog-tags">
                ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
            <div class="blog-actions">
                <button class="edit-btn" onclick="blogManager.editPost(${post.id})">Edit</button>
                <button class="delete-btn" onclick="blogManager.deletePost(${post.id})">Delete</button>
            </div>
        `;
        return postDiv;
    }
}

// Initialize Blog Manager
const blogManager = new BlogManager();