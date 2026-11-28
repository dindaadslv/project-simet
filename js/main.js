// Titik awal aplikasi. Dijalankan terakhir setelah semua modul dimuat.
map.on("load", () => {
    loadRadar(true);
    setInterval(() => loadRadar(false), CONFIG.refreshMs);
});
