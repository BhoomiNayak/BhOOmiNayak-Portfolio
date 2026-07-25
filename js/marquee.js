/* ============================================
   Tech Stack Marquee - Smooth constant scroll
   No scroll-speed reactivity (removes jank)
   ============================================ */
(function() {
    // Just pause marquee on hover, no scroll speed manipulation
    const marqueeRows = document.querySelectorAll('.marquee-row');
    
    marqueeRows.forEach(row => {
        const content = row.querySelector('.marquee-content');
        if (!content) return;

        row.addEventListener('mouseenter', () => {
            content.style.animationPlayState = 'paused';
        });
        row.addEventListener('mouseleave', () => {
            content.style.animationPlayState = 'running';
        });
    });
})();
