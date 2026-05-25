// ========================================================
// LOGIKA KHUSUS HALAMAN SUB-KONTEN ABOUT (STERIL)
// ========================================================

function slideNextPage(menuType) {
    // KUNCI: Jika yang diklik BUKAN about, jangan lakukan apa-apa di file ini!
    if (menuType !== 'about') return;

    const subContainer = document.getElementById('sub-page-container');
    if (!subContainer) return;

    subContainer.classList.add('sub-page-slide-in');
    
    const frame = document.querySelector('.hanging-frame-container');
    if (frame) {
        frame.style.animation = 'none';
        frame.offsetHeight;
        frame.style.animation = 'dropAndSwing 1.8s ease-out forwards';
    }
}

function closeSubPage() {
    const subContainer = document.getElementById('sub-page-container');
    if (subContainer) {
        subContainer.classList.remove('sub-page-slide-in');
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const scrollContainer = document.querySelector('.about-scroll-wrapper');

    if (!scrollContainer) return;
    scrollContainer.addEventListener('scroll', () => {
        const scrollTop = scrollContainer.scrollTop;
        const layers = document.querySelectorAll('.parallax-layer');

        layers.forEach(layer => {
            const speed = parseFloat(layer.getAttribute('data-speed')) || 0.5; 
            const yPos = -(scrollTop * speed);
            
            if (layer.classList.contains('layer-center')) {
                layer.style.transform = `translate(-50%, calc(-50% + ${yPos}px))`;
            } else {
                layer.style.transform = `translateY(${yPos}px)`;
            }
        });
    });
});
