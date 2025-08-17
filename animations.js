document.addEventListener('DOMContentLoaded', function() {
    const sectionsToAnimate = document.querySelectorAll('#work-dm, #work-smm, #services, #contact, #about');

    const observerOptions = {
        root: null, 
        threshold: 0.2 // Trigger when 20% of the element is visible
    };

    const sectionObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once visible
            }
        });
    }, observerOptions);

    sectionsToAnimate.forEach(section => {
        sectionObserver.observe(section);
    });

    // Make the header visible after a brief delay
    const header = document.getElementById('header');
    if (header) {
        setTimeout(() => {
            header.style.opacity = '1';
        }, 500); // Fades in after half a second
    }
});