// Trading emojis for rain effect
const tradingEmojis = ['📈', '📉', '💰', '💵', '💴', '💶', '💷', '💸', '🤑', '💹', '📊', '💲', '🪙', '💳', '🏦', '📱', '💻', '🎯', '🚀', '⚡'];

// Create emoji rain
function createEmojiRain() {
    const emojiRain = document.querySelector('.emoji-rain');
    if (!emojiRain) return;

    const emojiCount = 50;
    
    for (let i = 0; i < emojiCount; i++) {
        setTimeout(() => {
            const emoji = document.createElement('div');
            emoji.className = 'emoji';
            emoji.textContent = tradingEmojis[Math.floor(Math.random() * tradingEmojis.length)];
            emoji.style.left = Math.random() * 100 + '%';
            emoji.style.animationDuration = (Math.random() * 1 + 1) + 's';
            emoji.style.animationDelay = (Math.random() * 0.3) + 's';
            emojiRain.appendChild(emoji);

            // Remove emoji after animation
            setTimeout(() => {
                emoji.remove();
            }, 5000);
        }, i * 60);
    }
}

// Initial page load
window.addEventListener('load', function() {
    const pageLoader = document.querySelector('.page-loader');
    
    if (pageLoader) {
        // Hide loader after 400ms
        setTimeout(() => {
            pageLoader.classList.add('hidden');
            
            // Remove from DOM after transition
            setTimeout(() => {
                pageLoader.remove();
                // Trigger scroll animations after loader is removed
                triggerInitialAnimations();
            }, 400);
        }, 800);
    }
});

// Function to trigger initial animations
function triggerInitialAnimations() {
    // Trigger animations for elements in viewport
    const elementsInView = document.querySelectorAll('.animate-on-scroll, .slide-up, .slide-left, .slide-right, .fade-in, .scale-up, .zoom-in, .bounce-in, .rotate-in, .flip-in');
    
    elementsInView.forEach(element => {
        const rect = element.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isInViewport) {
            element.classList.add('animated');
        }
    });
}

// Page transition loader
function showTransitionLoader() {
    const transitionLoader = document.querySelector('.transition-loader');
    const loadingBar = document.querySelector('.loading-bar');
    
    if (transitionLoader) {
        transitionLoader.classList.add('active');
    }
    
    if (loadingBar) {
        loadingBar.classList.add('active');
    }
}

function hideTransitionLoader() {
    const transitionLoader = document.querySelector('.transition-loader');
    const loadingBar = document.querySelector('.loading-bar');
    
    setTimeout(() => {
        if (transitionLoader) {
            transitionLoader.classList.remove('active');
        }
        
        if (loadingBar) {
            loadingBar.classList.remove('active');
        }
    }, 300);
}

// Intercept all internal links for smooth transitions
document.addEventListener('DOMContentLoaded', function() {
    // Get all links
    const links = document.querySelectorAll('a[href]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Check if it's an internal link (not anchor, not external)
            if (href && 
                !href.startsWith('#') && 
                !href.startsWith('http') && 
                !href.startsWith('mailto:') && 
                !href.startsWith('tel:') &&
                href.endsWith('.html')) {
                
                e.preventDefault();
                
                // Show transition loader
                showTransitionLoader();
                
                // Navigate after short delay
                setTimeout(() => {
                    window.location.href = href;
                }, 400);
            }
        });
    });
    
    // Hide transition loader when page loads
    hideTransitionLoader();
});

// Handle browser back/forward buttons
window.addEventListener('pageshow', function(event) {
    hideTransitionLoader();
});

// Show loader when navigating away
window.addEventListener('beforeunload', function() {
    showTransitionLoader();
});
