document.addEventListener('DOMContentLoaded', () => {
    const photo = document.querySelector('.photo-frame');
    const welcome = document.querySelector('.welcome-banner');
    const landing = document.getElementById('landing-page');
    const loading = document.getElementById('loading-page');
    const portfolio = document.getElementById('portfolio-page');
    const progressFill = document.querySelector('.progress-fill');
    const timeLeftDisplay = document.getElementById('time-left');

    // 1. Logika Jatuh Mantul (Awal)
    setTimeout(() => {
        photo.classList.add('animate-fall');
    }, 1000);

    setTimeout(() => {
        welcome.classList.add('animate-fall');
    }, 2000);

    // 2. Logika Keyboard Trigger (Ctrl + Alt)
    document.addEventListener('keydown', (e) => {
        // e.ctrlKey mengecek tombol Control
        // e.altKey mengecek tombol Alt
        if (e.ctrlKey && e.altKey) {
            e.preventDefault(); // Mencegah fungsi default browser jika ada
            
            // Cek jika sedang di landing, maka mulai booting
            if (!landing.classList.contains('hidden')) {
                startBooting();
            }
        }
    });

    function startBooting() {
        // Sembunyikan landing
        landing.classList.add('hidden');

        // Tampilkan loading kucing
        setTimeout(() => {
            loading.classList.remove('hidden');
            
            let timeLeft = 3.0;
            let progress = 0;
            
            const interval = setInterval(() => {
                timeLeft -= 0.1;
                progress += 1.33;

                if (timeLeft <= 0) {
                    clearInterval(interval);
                    timeLeftDisplay.innerText = "0.0";
                    progressFill.style.width = "100%";
                    
                    // Masuk ke portfolio utama (Menu Utama)
                    setTimeout(() => {
                        loading.classList.add('hidden');
                        portfolio.classList.remove('hidden');
                        
                        // Memastikan status bar muncul
                        const statusBar = document.querySelector('.status-bar');
                        if(statusBar) statusBar.classList.remove('hidden');
                    }, 500);
                } else {
                    timeLeftDisplay.innerText = timeLeft.toFixed(1);
                    progressFill.style.width = progress + "%";
                }
            }, 100);
        }, 500);
    }
});