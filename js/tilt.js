/* ============================================
   3D Tilt Effect for Project Cards & About Card
   ============================================ */
(function() {
    const cards = document.querySelectorAll('[data-tilt]');

    cards.forEach(card => {
        const inner = card.querySelector('.project-card-inner') || card.querySelector('.about-card-inner');
        if (!inner) return;

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Calculate rotation (max 6 degrees for about, 8 for project)
            const maxTilt = card.classList.contains('about-card') ? 4 : 8;
            const rotateX = ((y - centerY) / centerY) * -maxTilt;
            const rotateY = ((x - centerX) / centerX) * maxTilt;

            inner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;

            // Update CSS custom properties for glow effect
            const percentX = (x / rect.width) * 100;
            const percentY = (y / rect.height) * 100;
            inner.style.setProperty('--mouse-x', percentX + '%');
            inner.style.setProperty('--mouse-y', percentY + '%');
        });

        card.addEventListener('mouseleave', () => {
            inner.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
            inner.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            
            setTimeout(() => {
                inner.style.transition = '';
            }, 500);
        });

        card.addEventListener('mouseenter', () => {
            inner.style.transition = '';
        });
    });
})();
