// Smooth scroll for anchor links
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

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all tool cards and detail sections
document.querySelectorAll('.tool-card, .details, .archive, .methodology').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add current date to header if needed
const updateDate = () => {
    const dateElements = document.querySelectorAll('[data-current-date]');
    if (dateElements.length > 0) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        const currentDate = new Date().toLocaleDateString('de-DE', options);
        dateElements.forEach(el => {
            el.textContent = currentDate;
        });
    }
};

updateDate();

// External link indicator
document.querySelectorAll('a[target="_blank"]').forEach(link => {
    link.setAttribute('rel', 'noopener noreferrer');
});

// Console message
console.log('%c🤖 Wöchentliche KI-Tool-Analyse', 'font-size: 20px; font-weight: bold; color: #667eea;');
console.log('%cErstellt von Manus AI', 'font-size: 14px; color: #6b7280;');
console.log('%cGitHub: https://github.com/rogerbasler/ki-tool-analyse-website', 'font-size: 12px; color: #10b981;');
