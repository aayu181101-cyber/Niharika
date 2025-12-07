document.addEventListener('DOMContentLoaded', () => {

    /* Fade In Animation on Scroll */
    const faders = document.querySelectorAll('.fade-in, .fade-in-scroll');

    const appearOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function (entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    /* Sticky Header Transition (Optional) */
    const header = document.querySelector('.portfolio-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.style.padding = '1rem 5%';
                header.style.opacity = '0.98';
            } else {
                header.style.padding = '1.5rem 5%';
                header.style.opacity = '0.95';
            }
        });
    }
});
