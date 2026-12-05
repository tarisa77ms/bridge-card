// Fungsi untuk berpindah halaman (Screen)
function navigateTo(screenId, navElement = null) {
    // 1. Sembunyikan semua layar
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });

    // 2. Tampilkan layar yang dituju
    const targetScreen = document.getElementById(screenId);
    if(targetScreen) {
        targetScreen.classList.add('active');
    }

    // 3. Atur status aktif pada Bottom Navigation
    // Jika fungsi dipanggil dari Bottom Nav, update class active
    if (navElement) {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => item.classList.remove('active'));
        navElement.classList.add('active');
    } 
    // Jika fungsi dipanggil dari tombol di dalam layar (misal: Back button di Detail)
    // Kita perlu menyinkronkan bottom nav agar sesuai dengan layar yang sedang dibuka
    else {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.classList.remove('active');
            // Cek apakah ID screen cocok dengan atribut onclick di bottom nav
            const onclickAttr = item.getAttribute('onclick');
            if (onclickAttr && onclickAttr.includes(screenId)) {
                item.classList.add('active');
            }
        });
    }
}