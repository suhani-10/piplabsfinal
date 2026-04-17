// Intersection Observer for Scroll Animations
const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            // Animate skill bars when skill-item becomes visible
            if (entry.target.classList.contains('skill-item')) {
                const progress = entry.target.querySelector('.skill-progress');
                if (progress) {
                    const targetWidth = progress.getAttribute('data-progress');
                    setTimeout(() => { progress.style.width = targetWidth + '%'; }, 300);
                }
            }
        } else {
            // Remove animation class when element goes out of view (for re-animation on scroll back)
            entry.target.classList.remove('animated');
            // Reset skill bar
            if (entry.target.classList.contains('skill-item')) {
                const progress = entry.target.querySelector('.skill-progress');
                if (progress) progress.style.width = '0';
            }
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Flag to check if initial animations should be delayed
let loaderActive = document.querySelector('.page-loader') !== null;

// Function to add animation classes to elements
function initScrollAnimations() {
    // Hero section elements (already have animations, skip)
    
    // Offerings/Services cards
    document.querySelectorAll('.offering-card').forEach((card, index) => {
        card.classList.add('slide-up', `stagger-${(index % 6) + 1}`);
        animationObserver.observe(card);
    });
    
    // Service cards
    document.querySelectorAll('.service-card').forEach((card, index) => {
        card.classList.add('zoom-in', `stagger-${(index % 3) + 1}`);
        animationObserver.observe(card);
    });
    
    // Feature items
    document.querySelectorAll('.feature-item').forEach((item, index) => {
        item.classList.add('slide-up', `stagger-${(index % 6) + 1}`);
        animationObserver.observe(item);
    });
    
    // Apply steps
    document.querySelectorAll('.apply-step').forEach((step, index) => {
        step.classList.add('slide-left', `stagger-${index + 1}`);
        animationObserver.observe(step);
    });
    
    // Apply CTA box
    const applyCta = document.querySelector('.apply-cta-box');
    if (applyCta) {
        applyCta.classList.add('slide-right');
        animationObserver.observe(applyCta);
    }
    
    // Stats bubbles
    document.querySelectorAll('.stat-bubble').forEach((bubble, index) => {
        bubble.classList.add('bounce-in', `stagger-${index + 1}`);
        animationObserver.observe(bubble);
    });
    
    // Speciality cards
    document.querySelectorAll('.speciality-card').forEach((card, index) => {
        card.classList.add('scale-up', `stagger-${(index % 4) + 1}`);
        animationObserver.observe(card);
    });
    
    // Skill items
    document.querySelectorAll('.skill-item').forEach((item, index) => {
        item.classList.add('slide-right', `stagger-${index + 1}`);
        animationObserver.observe(item);
    });
    
    // Testimonial cards - skip, handled by slider
    
    // Mentor card
    const mentorCard = document.querySelector('.mentor-card-3d');
    if (mentorCard) {
        mentorCard.classList.add('zoom-in');
        animationObserver.observe(mentorCard);
    }

    // Mentor card inner for text reveal
    const mentorCardInner = document.querySelector('.mentor-card-inner');
    if (mentorCardInner) {
        const mentorObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                } else {
                    entry.target.classList.remove('visible');
                }
            });
        }, {
            threshold: 0.3
        });
        mentorObserver.observe(mentorCardInner);
    }
    
    // FAQ items
    document.querySelectorAll('.faq-item').forEach((item, index) => {
        item.classList.add('slide-up', `stagger-${(index % 7) + 1}`);
        animationObserver.observe(item);
    });
    
    // Timeline items
    document.querySelectorAll('.timeline-item').forEach((item, index) => {
        if (index % 2 === 0) {
            item.classList.add('slide-left', `stagger-${index + 1}`);
        } else {
            item.classList.add('slide-right', `stagger-${index + 1}`);
        }
        animationObserver.observe(item);
    });
    
    // Section headers
    document.querySelectorAll('.section-header, .offerings-header, .apply-header, .specialities-header, .mentor-header, .faq-header').forEach(header => {
        header.classList.add('fade-in');
        animationObserver.observe(header);
    });
    
    // Footer sections
    document.querySelectorAll('.footer-main, .footer-bottom-section').forEach(section => {
        section.classList.add('slide-up');
        animationObserver.observe(section);
    });
    
    // Course detail page elements
    document.querySelectorAll('.feature-item-detail').forEach((item, index) => {
        item.classList.add('slide-left', `stagger-${index + 1}`);
        animationObserver.observe(item);
    });
    
    document.querySelectorAll('.highlight-card').forEach((card, index) => {
        card.classList.add('scale-up', `stagger-${(index % 4) + 1}`);
        animationObserver.observe(card);
    });
    
    const courseCard = document.querySelector('.course-card');
    if (courseCard) {
        courseCard.classList.add('slide-right');
        animationObserver.observe(courseCard);
    }
    
    // Enrollment page elements
    const formContainer = document.querySelector('.form-container');
    if (formContainer) {
        formContainer.classList.add('slide-left');
        animationObserver.observe(formContainer);
    }
    
    const contactInfoContainer = document.querySelector('.contact-info-container');
    if (contactInfoContainer) {
        contactInfoContainer.classList.add('slide-right');
        animationObserver.observe(contactInfoContainer);
    }
    
    // Payment page elements
    const orderSummary = document.querySelector('.order-summary');
    if (orderSummary) {
        orderSummary.classList.add('slide-left');
        orderSummary.style.transitionDelay = '0.2s';
        animationObserver.observe(orderSummary);
    }
    
    const paymentDetails = document.querySelector('.payment-details');
    if (paymentDetails) {
        paymentDetails.classList.add('slide-right');
        paymentDetails.style.transitionDelay = '0.2s';
        animationObserver.observe(paymentDetails);
    }
    
    // Form groups with stagger
    document.querySelectorAll('.form-group').forEach((group, index) => {
        group.classList.add('fade-in', `stagger-${(index % 8) + 1}`);
        animationObserver.observe(group);
    });
    
    // Contact info items
    document.querySelectorAll('.contact-info-item').forEach((item, index) => {
        item.classList.add('slide-up', `stagger-${index + 1}`);
        animationObserver.observe(item);
    });
    
    // Summary items
    document.querySelectorAll('.summary-item').forEach((item, index) => {
        item.classList.add('fade-in', `stagger-${index + 1}`);
        animationObserver.observe(item);
    });
}

// Initialize animations when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initScrollAnimations();
        // Don't trigger animations if loader is present
        if (!loaderActive) {
            setTimeout(() => {
                triggerVisibleAnimations();
            }, 100);
        }
    });
} else {
    initScrollAnimations();
    // Don't trigger animations if loader is present
    if (!loaderActive) {
        setTimeout(() => {
            triggerVisibleAnimations();
        }, 100);
    }
}

// Function to trigger animations for visible elements
function triggerVisibleAnimations() {
    const elementsInView = document.querySelectorAll('.animate-on-scroll, .slide-up, .slide-left, .slide-right, .fade-in, .scale-up, .zoom-in, .bounce-in, .rotate-in, .flip-in');
    
    elementsInView.forEach(element => {
        const rect = element.getBoundingClientRect();
        const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isInViewport) {
            element.classList.add('animated');
        }
    });
}

// Re-observe elements on window resize (for mobile orientation changes)
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Re-initialize animations on resize
        initScrollAnimations();
    }, 250);
});

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';
