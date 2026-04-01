// =====================================================
// JavaScript - KiếmTiền Online Website
// Tính năng: Dark Mode, Animations, Interactions
// =====================================================

// =====================================================
// 1. DARK MODE TOGGLE
// =====================================================
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)');

// Kiểm tra theme được lưu trong localStorage
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme) {
        document.body.classList.toggle('dark-mode', savedTheme === 'dark');
        updateThemeIcon(savedTheme === 'dark');
    } else if (prefersDarkMode.matches) {
        document.body.classList.add('dark-mode');
        updateThemeIcon(true);
    }
}

// Cập nhật icon khi chuyển đổi theme
function updateThemeIcon(isDark) {
    themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

// Sự kiện click nút theme toggle
themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcon(isDark);
});

// =====================================================
// 2. MOBILE MENU TOGGLE
// =====================================================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Animate menu toggle
    menuToggle.querySelectorAll('span').forEach((span, index) => {
        if (navLinks.classList.contains('active')) {
            if (index === 0) span.style.transform = 'rotate(45deg) translate(10px, 10px)';
            if (index === 1) span.style.opacity = '0';
            if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -7px)';
        } else {
            span.style.transform = '';
            span.style.opacity = '';
        }
    });
});

// Đóng menu khi click vào link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.querySelectorAll('span').forEach(span => {
            span.style.transform = '';
            span.style.opacity = '';
        });
    });
});

// =====================================================
// 3. BACK TO TOP BUTTON
// =====================================================
const backToTop = document.getElementById('backToTop');

// Hiển thị nút back to top khi scroll
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

// Scroll to top khi click nút
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// =====================================================
// 4. SCROLL TO SECTION (Smooth Scroll)
// =====================================================
function scrollToJobs() {
    const jobsSection = document.getElementById('jobs');
    jobsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// =====================================================
// 5. COUNTER ANIMATION
// =====================================================
const counters = document.querySelectorAll('.counter');
const speed = 200; // Tốc độ animation (ms)
let hasAnimated = false;

function startCounters() {
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / speed;
        let current = 0;

        const updateCounter = () => {
            current += increment;
            
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString('vi-VN');
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString('vi-VN');
            }
        };

        updateCounter();
    });
}

// Trigger counter animation khi scroll đến section stats
const statsSection = document.querySelector('.stats-section');
const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimated) {
            startCounters();
            hasAnimated = true;
        }
    });
}, observerOptions);

if (statsSection) {
    observer.observe(statsSection);
}

// =====================================================
// 6. TYPING EFFECT
// =====================================================
class TypeWriter {
    constructor(element, texts, speed = 100) {
        this.element = element;
        this.texts = texts;
        this.speed = speed;
        this.index = 0;
        this.charIndex = 0;
        this.isDeleting = false;
    }

    type() {
        const currentText = this.texts[this.index];
        const displayText = this.isDeleting 
            ? currentText.substring(0, this.charIndex--) 
            : currentText.substring(0, this.charIndex++);

        this.element.textContent = displayText;

        let nextSpeed = this.speed;

        if (!this.isDeleting && this.charIndex === currentText.length) {
            nextSpeed = 1500; // Pause trước khi xóa
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.index = (this.index + 1) % this.texts.length;
            nextSpeed = 500; // Pause trước khi type tiếp
        }

        setTimeout(() => this.type(), nextSpeed);
    }

    start() {
        this.type();
    }
}

// Khởi động typing effect
const typingElement = document.querySelector('.typing-wrapper');
if (typingElement) {
    const texts = ['Kiếm Tiền Online Uy Tín', 'Công Việc Đơn Giản', 'Nhận Tiền Nhanh'];
    const typeWriter = new TypeWriter(typingElement, texts, 50);
    typeWriter.start();
}

// =====================================================
// 7. INITIALIZE AOS (Animate On Scroll)
// =====================================================
AOS.init({
    duration: 1000,
    offset: 100,
    easing: 'ease-in-out',
    once: false,
    mirror: false,
    anchorPlacement: 'top-bottom'
});

// =====================================================
// 8. INITIALIZE SWIPER (Reviews Slider)
// =====================================================
const reviewsSwiper = new Swiper('.reviewsSwiper', {
    effect: 'coverflow',
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: 'auto',
    coverflowEffect: {
        rotate: 50,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: true,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    loop: true,
    breakpoints: {
        320: {
            slidesPerView: 1,
            spaceBetween: 20,
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 40,
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 60,
        }
    }
});

// =====================================================
// 9. SMOOTH NAVBAR EFFECTS
// =====================================================
let lastScrollY = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    lastScrollY = window.scrollY;
    
    if (lastScrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// =====================================================
// 10. NAVBAR LINK ACTIVE STATE
// =====================================================
const navLinkElements = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinkElements.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--primary-color)';
        } else {
            link.style.color = '';
        }
    });
});

// =====================================================
// 11. LAZY LOADING IMAGES (Optional)
// =====================================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// =====================================================
// 12. FORM VALIDATION (If needed in future)
// =====================================================
function validateForm(formData) {
    const errors = [];
    
    for (let key in formData) {
        if (!formData[key]) {
            errors.push(`${key} không được để trống`);
        }
    }
    
    return errors;
}

// =====================================================
// 13. PERFORMANCE OPTIMIZATION
// =====================================================
// Debounce function để giảm số lần gọi function
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

// Throttle function để giới hạn tần suất gọi function
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// =====================================================
// 14. INITIALIZATION SEQUENCE
// =====================================================
// =====================================================
// 16. VISITOR COUNTER
// =====================================================
function initVisitorCounter() {
    const visitorCountElement = document.getElementById('visitorCount');
    if (!visitorCountElement) return;
    
    // Lấy số lượt truy cập từ localStorage
    let visitCount = localStorage.getItem('visitCount');
    
    if (visitCount === null) {
        visitCount = 1;
    } else {
        visitCount = parseInt(visitCount) + 1;
    }
    
    // Lưu lại vào localStorage
    localStorage.setItem('visitCount', visitCount);
    
    // Hiển thị trên trang
    visitorCountElement.textContent = visitCount.toLocaleString('vi-VN');
}

// =====================================================
// 16. ZALO NOTIFICATION
// =====================================================
function initNotification() {
    const notification = document.querySelector('.zalo-notification');
    const notificationClose = document.getElementById('notificationClose');
    const notificationBtn = document.querySelector('.notification-btn');
    
    if (!notification) return;
    
    // Check if notification was already shown in this session
    const notificationShown = sessionStorage.getItem('notificationShown');
    
    // Show notification after 5 seconds
    setTimeout(() => {
        if (!notificationShown) {
            notification.classList.add('show');
            notification.classList.remove('hide');
            
            // Mark as shown in this session
            sessionStorage.setItem('notificationShown', 'true');
            
            // Auto-hide notification after 10 seconds
            setTimeout(() => {
                notification.classList.remove('show');
                notification.classList.add('hide');
            }, 10000);
        }
    }, 5000);
    
    // Close button listener
    notificationClose.addEventListener('click', (e) => {
        e.preventDefault();
        notification.classList.remove('show');
        notification.classList.add('hide');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme
    initTheme();
    
    // Initialize visitor counter
    initVisitorCounter();
    
    // Initialize notification
    initNotification();
    
    // Log initialization complete
    console.log('✅ KiếmTiền Website Initialized Successfully');
});

// =====================================================
// 15. ERROR HANDLING
// =====================================================
window.addEventListener('error', (event) => {
    console.error('❌ Error:', event.error);
});

// Handle service worker (optional)
if ('serviceWorker' in navigator) {
    // Uncomment to enable PWA functionality
    // navigator.serviceWorker.register('/sw.js').catch(err => {
    //     console.log('ServiceWorker registration failed: ', err);
    // });
}
