// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking on links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
});


// Board Functionality
class BoardManager {
    constructor() {
        this.posts = JSON.parse(localStorage.getItem('boardPosts')) || [
            {
                id: 1,
                title: '에어컨 설치 문의드립니다',
                author: '김고객',
                date: '2024-01-15',
                content: '안녕하세요. 벽걸이형 에어컨 설치 가능한지 문의드립니다.'
            },
            {
                id: 2,
                title: '설치 후 사용법 문의',
                author: '이고객',
                date: '2024-01-14',
                content: '설치해주신 에어컨 리모컨 사용법을 알고 싶습니다.'
            }
        ];
        this.init();
    }

    init() {
        this.updateBoardDisplay();
        this.attachEventListeners();
    }

    attachEventListeners() {
        // Write post button
        document.getElementById('write-post-btn').addEventListener('click', () => {
            this.showPostModal();
        });

        // Post form submission
        document.getElementById('post-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addPost();
        });

        // Modal close
        document.querySelector('.close').addEventListener('click', () => {
            this.hidePostModal();
        });

        // Click outside modal to close
        document.getElementById('post-modal').addEventListener('click', (e) => {
            if (e.target.id === 'post-modal') {
                this.hidePostModal();
            }
        });
    }

    showPostModal() {
        document.getElementById('post-modal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    hidePostModal() {
        document.getElementById('post-modal').style.display = 'none';
        document.body.style.overflow = 'auto';
        document.getElementById('post-form').reset();
    }

    addPost() {
        const title = document.getElementById('post-title').value;
        const author = document.getElementById('post-author').value;
        const content = document.getElementById('post-content').value;

        const newPost = {
            id: Date.now(),
            title,
            author,
            content,
            date: new Date().toISOString().split('T')[0]
        };

        this.posts.unshift(newPost);
        this.savePosts();
        this.updateBoardDisplay();
        this.hidePostModal();

        // Show success message
        alert('게시글이 등록되었습니다.');
    }

    savePosts() {
        localStorage.setItem('boardPosts', JSON.stringify(this.posts));
    }

    updateBoardDisplay() {
        const boardPosts = document.getElementById('board-posts');
        
        boardPosts.innerHTML = this.posts.map(post => `
            <div class="board-item" onclick="boardManager.showPostDetail(${post.id})">
                <div class="col-title">${post.title}</div>
                <div class="col-author">${post.author}</div>
                <div class="col-date">${post.date}</div>
            </div>
        `).join('');
    }

    showPostDetail(postId) {
        const post = this.posts.find(p => p.id === postId);
        if (post) {
            alert(`제목: ${post.title}\n작성자: ${post.author}\n작성일: ${post.date}\n\n내용:\n${post.content}`);
        }
    }
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Gallery Lightbox Effect
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        const overlay = this.querySelector('.gallery-overlay');
        const title = overlay.querySelector('h4').textContent;
        const description = overlay.querySelector('p').textContent;
        
        // Simple lightbox effect
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="lightbox-close">&times;</span>
                <img src="${img.src}" alt="${img.alt}" class="lightbox-image">
                <div class="lightbox-info">
                    <h3>${title}</h3>
                    <p>${description}</p>
                </div>
            </div>
        `;
        
        lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            padding: 2rem;
        `;

        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';

        // Close lightbox
        const closeBtn = lightbox.querySelector('.lightbox-close');
        closeBtn.addEventListener('click', () => {
            lightbox.remove();
            document.body.style.overflow = 'auto';
        });

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.remove();
                document.body.style.overflow = 'auto';
            }
        });
    });
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }


    .lightbox-content {
        background: white;
        padding: 0;
        border-radius: 15px;
        position: relative;
        max-width: 90vw;
        max-height: 90vh;
        overflow: hidden;
        display: flex;
        flex-direction: column;
    }

    .lightbox-close {
        position: absolute;
        top: 1rem;
        right: 1.5rem;
        font-size: 2rem;
        cursor: pointer;
        color: white;
        z-index: 10001;
        background: rgba(0,0,0,0.5);
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .lightbox-image {
        width: 100%;
        height: auto;
        max-height: 70vh;
        object-fit: contain;
        display: block;
    }

    .lightbox-info {
        padding: 1.5rem;
        background: white;
    }

    .lightbox-info h3 {
        margin: 0 0 0.5rem 0;
        color: #2c5282;
        font-size: 1.3rem;
    }

    .lightbox-info p {
        margin: 0;
        color: #666;
    }
`;
document.head.appendChild(style);

// Initialize applications
let boardManager;

document.addEventListener('DOMContentLoaded', function() {
    boardManager = new BoardManager();

    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.backdropFilter = 'blur(15px)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        }
    });
});

// Contact functionality
function makeCall() {
    window.location.href = 'tel:010-8867-1020';
}

// Form validation helpers
function validateForm(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#e53e3e';
            isValid = false;
        } else {
            input.style.borderColor = '#e2e8f0';
        }
    });

    return isValid;
}

// Performance optimization: Lazy loading for images when added
function observeImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}