document.addEventListener("DOMContentLoaded", function () {

    const coverPage = document.getElementById('cover-page');
    const mainContent = document.getElementById('main-content');
    const openBtn = document.getElementById('open-btn');
    const music = document.getElementById('bg-music');

    // Sembunyikan halaman utama dulu (supaya animasi "slide masuk" terasa)
    mainContent.style.visibility = 'hidden';

    // =========================================
    // 1. LOGIKA TOMBOL BUKA UNDANGAN
    // =========================================
    if (openBtn) {
        openBtn.addEventListener('click', function () {
            // Tutup cover dengan animasi
            coverPage.classList.add('closing');

            // Mainkan musik dari detik ke-22
            if (music) {
                music.currentTime = 22;
                music.play().catch(() => {});
            }

            // Setelah cover selesai fade-out, tampilkan halaman undangan
            setTimeout(() => {
                coverPage.style.display = 'none';
                mainContent.style.visibility = 'visible';

                // Mulai animasi PPT: semua blok masuk bertahap
                triggerEntryAnimations();

            }, 900); // sesuai durasi transition cover (0.9s)
        });
    }

    // =========================================
    // 2. ANIMASI MASUK SEPERTI PPT
    //    Tiap blok muncul berurutan dengan delay
    // =========================================
    function triggerEntryAnimations() {
        const blocks = document.querySelectorAll('.section-block.anim');

        blocks.forEach((block, index) => {
            // Baca delay dari data-delay attribute (ms), fallback ke index * 150ms
            const dataDelay = parseInt(block.getAttribute('data-delay')) || (index * 150);
            const BASE_DELAY = 100; // sedikit jeda setelah cover hilang

            setTimeout(() => {
                block.classList.add('visible');
            }, BASE_DELAY + dataDelay);
        });
    }

    // =========================================
    // 3. ANIMASI SCROLL (untuk blok yang di-scroll
    //    setelah animasi awal selesai)
    // =========================================
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Hanya animasikan jika halaman undangan sudah terbuka
                if (coverPage.style.display === 'none') {
                    entry.target.classList.add('visible');
                    scrollObserver.unobserve(entry.target);
                }
            }
        });
    }, { threshold: 0.12 });

    // Observe semua blok untuk scroll-trigger (backup jika belum visible)
    document.querySelectorAll('.section-block.anim').forEach(el => {
        scrollObserver.observe(el);
    });

});
