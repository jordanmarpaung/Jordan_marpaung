// ========================================================
// LOGIKA KHUSUS HALAMAN SUB-KONTEN PROJECT (STERIL & MANDIRI)
// ========================================================

// Kita timpa fungsi global agar bisa menangani About dan Project secara adil
window.slideNextPage = function(menuType) {
    
    // 1. JIKA YANG DIKLIK ADALAH ABOUT
    if (menuType === 'about') {
        const subContainer = document.getElementById('sub-page-container');
        if (subContainer) {
            subContainer.classList.add('sub-page-slide-in');
        }
        
        const frame = document.querySelector('.hanging-frame-container');
        if (frame) {
            frame.style.animation = 'none';
            frame.offsetHeight; // Trik reflow browser
            frame.style.animation = 'dropAndSwing 1.8s ease-out forwards';
        }
    }
    
    // 2. JIKA YANG DIKLIK ADALAH PROJECT (Kosong & Siap Diisi)
    else if (menuType === 'project') {
        const projectContainer = document.getElementById('project-page-container');
        if (projectContainer) {
            // Mengaktifkan pilar project milikmu sendiri
            projectContainer.classList.add('project-page-slide-in');
        }
    }
};

// Kita timpa juga fungsi close globalnya biar adil
window.closeSubPage = function() {
    // Tutup wadah About jika terbuka
    const subContainer = document.getElementById('sub-page-container');
    if (subContainer) {
        subContainer.classList.remove('sub-page-slide-in');
    }

    // Tutup wadah Project jika terbuka
    const projectContainer = document.getElementById('project-page-container');
    if (projectContainer) {
        projectContainer.classList.remove('project-page-slide-in');
    }
};
