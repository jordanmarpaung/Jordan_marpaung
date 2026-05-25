// ========================================================
// LOGIKA NAVIGASI HALAMAN PF (PORTFOLIO DETAILED)
// ========================================================

document.addEventListener("DOMContentLoaded", () => {
    // 1. Ambil elemen tombol di status bar (Ikon ke-1 dan ke-3)
    const homeBtn = document.querySelector('.nav-icons .box-icon:nth-child(1)');
    const pfBtn = document.querySelector('.nav-icons .box-icon:nth-child(3)');

    // 2. Ambil elemen halaman utama dan halaman PF
    const portfolioPage = document.getElementById('portfolio-page');
    const pfPage = document.getElementById('pf-page');

    // Jika elemen tidak ditemukan di HTML, stop script agar tidak error
    if (!homeBtn || !pfBtn || !portfolioPage || !pfPage) return;

    // 3. EVENT: Ketika Tombol "Pf" di Status Bar Diklik
    pfBtn.addEventListener('click', () => {
        // Sembunyikan halaman menu utama wajah
        portfolioPage.classList.add('hidden');
        
        // Munculkan halaman PF (abstrak biru-ungu)
        pfPage.classList.remove('hidden');
        
        // Pindahkan status bar hitam agar ikut terbawa ke halaman PF
        const statusBar = document.querySelector('.status-bar');
        if (statusBar) {
            pfPage.appendChild(statusBar);
        }
        
        // Update border biru aktif ke tombol PF
        document.querySelectorAll('.box-icon').forEach(icon => icon.classList.remove('active'));
        pfBtn.classList.add('active');
    });

    // 4. EVENT: Ketika Tombol "Home" di Status Bar Diklik (Untuk Kembali)
    homeBtn.addEventListener('click', () => {
        goToMainMenu();
    });
});

// 5. FUNGSI: Tombol Back Kanan Atas & Klik Tombol Home
function goToMainMenu() {
    const portfolioPage = document.getElementById('portfolio-page');
    const pfPage = document.getElementById('pf-page');
    const homeBtn = document.querySelector('.nav-icons .box-icon:nth-child(1)');
    
    if (!portfolioPage || !pfPage || !homeBtn) return;

    // Sembunyikan halaman PF
    pfPage.classList.add('hidden');
    
    // Munculkan kembali halaman menu utama wajah
    portfolioPage.classList.remove('hidden');
    
    // Kembalikan status bar hitam ke menu utama wajah
    const statusBar = document.querySelector('  .status-bar');
    if (statusBar) {
        portfolioPage.appendChild(statusBar);
    }
    
    // Kembalikan border biru aktif ke tombol Home
    document.querySelectorAll('.box-icon').forEach(icon => icon.classList.remove('active'));
    homeBtn.classList.add('active');
}

// Sambungkan fungsi global untuk tombol panah kembali di HTML (onclick="backToMenu()")
function backToMenu() {
    const subContainer = document.getElementById('sub-page-container');
    const projectContainer = document.getElementById('project-page-container');
    const eduContainer = document.getElementById('education-page-container'); // Ambil elemen Education
    
    // 1. Cek status semua sub-halaman
    const isAboutOpen = subContainer && subContainer.classList.contains('sub-page-slide-in');
    const isProjectOpen = projectContainer && projectContainer.classList.contains('project-page-slide-in');
    const isEduOpen = eduContainer && eduContainer.classList.contains('sub-page-active'); // Cek apakah Education aktif

    // 2. Logika navigasi yang benar
    if (isEduOpen) {
        // Jika Education terbuka, tutup Education saja
        eduContainer.classList.add('sub-page-slide-out');
        eduContainer.classList.remove('sub-page-active');
    } else if (isAboutOpen || isProjectOpen) {
        // Jika About atau Project terbuka, tutup mereka
        closeSubPage(); 
    } else {
        // Hanya jika SEMUANYA tertutup, baru mundur ke Menu Utama (Home)
        goToMainMenu();
    }
}   