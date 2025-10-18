// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
const closeIcon = document.getElementById('close-icon');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        menuIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Add active state to navigation on scroll
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.classList.add('shadow-lg');
    } else {
        nav.classList.remove('shadow-lg');
    }
});

// Newsletter form submission
const newsletterForm = document.querySelector('footer input[type="email"]');
const newsletterBtn = document.querySelector('footer button');

if (newsletterBtn) {
    newsletterBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const email = newsletterForm.value;
        
        if (email && validateEmail(email)) {
            alert('Thank you for subscribing! You will receive our latest articles.');
            newsletterForm.value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

// Email validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Social media button interactions
const socialButtons = document.querySelectorAll('.bg-blue-600, .bg-blue-400, .bg-red-600');
socialButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        if (this.classList.contains('cursor-pointer')) {
            e.preventDefault();
            const platform = this.querySelector('.text-3xl').textContent;
            console.log('Social media click:', platform);
        }
    });
});

// Article click tracking
const articles = document.querySelectorAll('article');
articles.forEach(article => {
    article.addEventListener('click', function(e) {
        const title = this.querySelector('h2, h3, h4')?.textContent;
        console.log('Article clicked:', title);
    });
});

// Lazy loading images (if needed)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add loading animation to images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
    });
});

// Search button functionality
const searchBtn = document.querySelector('button svg[class*="w-5"]')?.parentElement;
if (searchBtn) {
    searchBtn.addEventListener('click', function() {
        const searchTerm = prompt('Enter search term:');
        if (searchTerm) {
            console.log('Searching for:', searchTerm);
            alert('Search functionality will be implemented soon!');
        }
    });
}

// Console log for debugging
console.log('Newspaper website loaded successfully!');
console.log('Total articles:', articles.length);