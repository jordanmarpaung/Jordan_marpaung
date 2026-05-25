// education.js

// Fungsi untuk membuka halaman Education
function openEducationPage() {
    const eduContainer = document.getElementById('education-page-container');
    
    if (eduContainer) {
        // Menghapus kelas slide-out (yang menyembunyikan elemen)
        eduContainer.classList.remove('sub-page-slide-out');
        
        // Menambahkan kelas aktif agar muncul ke layar
        eduContainer.classList.add('sub-page-active');
    }
}

// Menambahkan Event Listener jika Anda ingin tombolnya otomatis terdeteksi
document.addEventListener('DOMContentLoaded', () => {
    // Pastikan tombol Education memiliki logika klik
    // Kita mencari elemen "Education" di dalam menu track record
    const eduButtons = document.querySelectorAll('.text-tech'); 
    
    eduButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            openEducationPage();
        });
    });
});

// Fungsi untuk menutup halaman Education (dihubungkan ke tombol back di HTML)
function backFromEducation() {
    const eduContainer = document.getElementById('education-page-container');
    if (eduContainer) {
        eduContainer.classList.remove('sub-page-active');
        eduContainer.classList.add('sub-page-slide-out');
    }
}