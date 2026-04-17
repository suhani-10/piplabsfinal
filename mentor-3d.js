// 3D Spatial Scroll Zoom Effect for Mentor Section
const mentorSection = document.querySelector('.mentor-section');

if (mentorSection) {
    // 3D text animation disabled
    
    // Parallax effect for mentor image
    const mentorImage = document.querySelector('.mentor-image');
    const mentorCardInner = document.querySelector('.mentor-card-inner');
    
    if (mentorImage && mentorCardInner) {
        window.addEventListener('scroll', () => {
            const rect = mentorSection.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            if (rect.top < windowHeight && rect.bottom > 0) {
                // Calculate scroll progress through the section
                const scrollProgress = (windowHeight - rect.top) / (windowHeight + rect.height);
                const parallaxOffset = (scrollProgress - 0.5) * 50;
                
                // Apply parallax transform
                mentorImage.style.transform = `translateY(${parallaxOffset}px) scale(1.05)`;
            }
        });
        
        // Mouse move parallax effect (desktop only)
        if (window.innerWidth > 768) {
            mentorCardInner.addEventListener('mousemove', (e) => {
                const rect = mentorCardInner.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                mentorCardInner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
                
                // Image moves opposite direction for depth
                const moveX = (x - centerX) / 30;
                const moveY = (y - centerY) / 30;
                mentorImage.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
            });
            
            mentorCardInner.addEventListener('mouseleave', () => {
                mentorCardInner.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
                mentorImage.style.transform = 'translate(0, 0) scale(1)';
            });
        }
    }
}
