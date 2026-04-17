// FAQ Accordion Functionality
console.log('FAQ Script Loaded');

function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    console.log('Initializing FAQ - Items found:', faqItems.length);
    
    if (faqItems.length === 0) {
        console.warn('No FAQ items found!');
        return;
    }
    
    faqItems.forEach((item, index) => {
        const question = item.querySelector('.faq-question');
        
        if (!question) {
            console.warn('No question button found in FAQ item', index);
            return;
        }
        
        console.log('Setting up FAQ item', index);
        
        // Remove any existing listeners
        const newQuestion = question.cloneNode(true);
        question.parentNode.replaceChild(newQuestion, question);
        
        newQuestion.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('FAQ item clicked:', index);
            
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faq => {
                faq.classList.remove('active');
            });
            
            // Toggle the clicked item
            if (!isActive) {
                item.classList.add('active');
                console.log('FAQ item opened:', index);
            } else {
                console.log('FAQ item closed:', index);
            }
        });
    });
    
    console.log('FAQ initialization complete!');
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeFAQ);
} else {
    // DOM is already loaded
    initializeFAQ();
}

// Also try after a short delay to ensure all elements are rendered
setTimeout(initializeFAQ, 500);
