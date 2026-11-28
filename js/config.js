// Pengaturan terpusat. Ubah nilai di sini, jangan menulis ulang angka di file lain.
const CONFIG = {
    apiUrl: "https://api.rainviewer.com/public/weather-maps.json",
    color: 2,               // Universal Blue (satu-satunya skema di API sejak 1 Jan 2026)
    options: "1_0",         // {smooth}_{snow}
    tileSize: 256,
    radarMaxZoom: 7,        // batas zoom tile radar menurut dokumentasi RainViewer
    center: [118, -2.5],    // [lng, lat] tengah Indonesia
    zoom: 4,
    maxZoom: 12,
    refreshMs: 5 * 60 * 1000,
    timeZone: "Asia/Jakarta"
};
