document.addEventListener("DOMContentLoaded", function() {

    // Opsi untuk Intersection Observer
    const observerOptions = {
        root: null, // Menggunakan viewport sebagai root
        rootMargin: '0px',
        threshold: 0.1 // Elemen dianggap terlihat jika 10% areanya masuk viewport
    };

    // Fungsi callback yang akan dijalankan ketika elemen terlihat
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            // Jika elemen masuk ke dalam viewport
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Berhenti mengamati elemen ini setelah animasi dijalankan
                observer.unobserve(entry.target); 
            }
        });
    };

    // Buat observer baru
    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Ambil semua elemen dengan class .fade-in dan amati
    const elementsToFadeIn = document.querySelectorAll('.fade-in');
    elementsToFadeIn.forEach(element => {
        observer.observe(element);
    });

});