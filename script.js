// Navbar scroll effect
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.classList.toggle('nav-open');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('nav-open');
    });
});

// Close menu when clicking the overlay
document.addEventListener('click', (e) => {
    if (document.body.classList.contains('nav-open') && !e.target.closest('.navbar')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('nav-open');
    }
});

// Animated candlestick chart
const canvas = document.getElementById('chartCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

let candlesticks = [];
const candleWidth = 20;
const candleGap = 10;
const maxCandles = Math.floor(canvas.width / (candleWidth + candleGap));

function generateCandle(prevClose) {
    const open = prevClose || 100 + Math.random() * 50;
    const close = open + (Math.random() - 0.5) * 30;
    const high = Math.max(open, close) + Math.random() * 15;
    const low = Math.min(open, close) - Math.random() * 15;
    return { open, close, high, low };
}

function initCandlesticks() {
    candlesticks = [];
    let prevClose = 120;
    for (let i = 0; i < maxCandles; i++) {
        const candle = generateCandle(prevClose);
        candlesticks.push(candle);
        prevClose = candle.close;
    }
}

function drawChart() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    const padding = 40;
    const chartHeight = canvas.height - padding * 2;
    
    const allValues = candlesticks.flatMap(c => [c.high, c.low]);
    const maxPrice = Math.max(...allValues);
    const minPrice = Math.min(...allValues);
    const priceRange = maxPrice - minPrice;
    
    candlesticks.forEach((candle, i) => {
        const x = padding + i * (candleWidth + candleGap);
        
        const openY = padding + ((maxPrice - candle.open) / priceRange) * chartHeight;
        const closeY = padding + ((maxPrice - candle.close) / priceRange) * chartHeight;
        const highY = padding + ((maxPrice - candle.high) / priceRange) * chartHeight;
        const lowY = padding + ((maxPrice - candle.low) / priceRange) * chartHeight;
        
        const isGreen = candle.close > candle.open;
        ctx.strokeStyle = isGreen ? '#00FF88' : '#FF4444';
        ctx.fillStyle = isGreen ? '#00FF88' : '#FF4444';
        
        // Draw wick
        ctx.beginPath();
        ctx.moveTo(x + candleWidth / 2, highY);
        ctx.lineTo(x + candleWidth / 2, lowY);
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Draw body
        const bodyHeight = Math.abs(closeY - openY);
        const bodyY = Math.min(openY, closeY);
        
        if (isGreen) {
            ctx.fillRect(x, bodyY, candleWidth, bodyHeight || 2);
        } else {
            ctx.fillRect(x, bodyY, candleWidth, bodyHeight || 2);
        }
    });
}

function animateChart() {
    candlesticks.shift();
    const lastCandle = candlesticks[candlesticks.length - 1];
    candlesticks.push(generateCandle(lastCandle.close));
    drawChart();
}

initCandlesticks();
drawChart();
setInterval(animateChart, 2000);

// Counter animation
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current) + '+';
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + '+';
        }
    };
    
    updateCounter();
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animate counters
            if (entry.target.classList.contains('stat-card')) {
                const counter = entry.target.querySelector('.stat-number');
                if (counter && !counter.classList.contains('animated')) {
                    counter.classList.add('animated');
                    animateCounter(counter);
                }
            }
            
            // Animate skill bars - handled by scroll-animations.js
            
            // Animate skill tags drop
            if (entry.target.id === 'skillTags') {
                const tags = entry.target.querySelectorAll('.skill-tag');
                tags.forEach((tag, index) => {
                    setTimeout(() => {
                        tag.classList.add('drop');
                    }, index * 200);
                });
            }
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.stat-card, .service-card, .feature-item, .skill-item, .timeline-item, #skillTags').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Skill bars handled by scroll-animations.js animationObserver

// Testimonial slider - pure CSS marquee, no JS needed

// Scroll to top button
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Parallax effect for hero
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroContent = document.querySelector('.hero-content');
    const heroVisual = document.querySelector('.hero-visual');
    
    if (heroContent && heroVisual) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroVisual.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
});

// Add hover effect to service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Enhanced card interactions
document.querySelectorAll('.service-card, .testimonial-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Console message
console.log('%c🚀 TradeMentor - Built with Pure HTML, CSS & JavaScript', 'color: #00FF88; font-size: 16px; font-weight: bold;');
console.log('%c💡 No frameworks, just pure code!', 'color: #00D4FF; font-size: 14px;');

// Mobile touch support for offering cards
if ('ontouchstart' in window) {
    const offeringCards = document.querySelectorAll('.offering-card');
    
    offeringCards.forEach(card => {
        card.addEventListener('touchstart', function(e) {
            // Remove active class from all cards
            offeringCards.forEach(c => c.classList.remove('active'));
            // Add active class to touched card
            this.classList.add('active');
        });
    });
    
    // Close card when tapping outside
    document.addEventListener('touchstart', function(e) {
        if (!e.target.closest('.offering-card')) {
            offeringCards.forEach(c => c.classList.remove('active'));
        }
    });
}
