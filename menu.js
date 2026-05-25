    /**
     * menu.js - Logika Transisi & Navigasi Menu Utama JordanIT
     * Fokus: Transisi Instan (Opsi A) & Jam Sistem
     */
        
    document.addEventListener('keydown', (e) => {
        // 1. Deteksi kombinasi tombol Alt + Tab
        // e.altKey mengecek apakah tombol Alt sedang ditahan
        // e.key === 'Tab' mengecek apakah tombol Tab ditekan
        if (e.altKey && e.key === 'Tab') {
            
            // 2. Mencegah fungsi bawaan Windows (pindah aplikasi) 
            // agar tetap berada di web portofolio kamu
            e.preventDefault(); 
            
            // 3. Mengambil elemen kontainer layar
            const indexScreen = document.getElementById('index-screen');
            const mainMenuScreen = document.getElementById('main-menu-screen');

            // 4. Eksekusi Transisi Instan
            if (indexScreen && mainMenuScreen) {
                indexScreen.classList.add('hidden'); // Sembunyikan Index
                mainMenuScreen.classList.remove('hidden'); // Munculkan Menu Utama
                
                console.log("Transisi ke Menu Utama Berhasil!");
            }
        }
    });

    /**
     * Fungsi untuk mengupdate Jam dan Tanggal di Status Bar
     * Agar terlihat seperti sistem operasi beneran
     */
    function updateSystemTime() {
        const timeElement = document.getElementById('clock');
        const dateElement = document.getElementById('date');
        
        if (!timeElement || !dateElement) return;

        const now = new Date();

        // Format Jam: Menambah angka 0 di depan jika jam/menit < 10
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        
        // Format Tanggal: DD/MM/YYYY
        const day = now.getDate().toString().padStart(2, '0');
        const month = (now.getMonth() + 1).toString().padStart(2, '0');
        const year = now.getFullYear();

        timeElement.innerText = `${hours}:${minutes}`;
        dateElement.innerText = `${day}/${month}/${year}`;
    }

    // Jalankan fungsi jam setiap 1 detik
    setInterval(updateSystemTime, 1000);

    // Panggil sekali saat file dimuat agar tidak menunggu 1 detik pertama
    updateSystemTime();


    /**
     * Fungsi untuk navigasi ke halaman sub-menu (termasuk Education)
     */
   /**
 * Fungsi untuk navigasi ke halaman sub-menu
 */
function slideNextPage(page) {
    const pages = {
        'about': document.getElementById('about-page-container'),
        'project': document.getElementById('project-page-container'),
        'tech': document.getElementById('education-page-container')
    };

    const targetPage = pages[page];

    if (targetPage) {
        targetPage.classList.remove('sub-page-slide-out');
        targetPage.classList.add('sub-page-active');
        console.log(`Berhasil membuka halaman: ${page}`);
    } else {
        console.error(`Halaman ${page} tidak ditemukan!`);
    }
}

/**
 * Fungsi untuk menutup halaman (kembali ke menu utama)
 */
/**
 * Fungsi untuk menutup halaman (kembali ke menu utama)
 */
function backToMenu(page, event) {
    if (event) event.stopPropagation(); // Mencegah klik menembus ke layar di bawahnya
    
    const pages = {
        'tech': document.getElementById('education-page-container'),
        // ... (about & project lainnya)
    };

    const targetPage = pages[page];
    if (targetPage) {
        targetPage.classList.add('sub-page-slide-out');
        targetPage.classList.remove('sub-page-active');
    }
}
/**
 * Event Listener untuk memastikan tombol Education bekerja
 */
document.addEventListener('DOMContentLoaded', () => {
    const eduBtn = document.querySelector('.text-tech'); 
    if (eduBtn) {
        eduBtn.addEventListener('click', () => {
            console.log("Tombol Education diklik!");
            slideNextPage('tech');
        });
    }
});