// Kontrol di panel dan garis waktu. Pemilik: peta dan UI.
// Bergantung pada: radar.js (play, stop, showFrame, ...), peta.js (flyToPoint), CITIES.

$("play").addEventListener("click", () => (timer ? stop() : play()));
$("prev").addEventListener("click", () => { stop(); showFrame(current - 1); });
$("next").addEventListener("click", () => { stop(); showFrame(current + 1); });
$("speed").addEventListener("change", () => { if (timer) play(); });

$("opacity").addEventListener("input", () => {
    $("opacityVal").textContent = getOpacity().toFixed(1);
    if (current >= 0 && map.getLayer(frames[current].id)) {
        map.setPaintProperty(frames[current].id, "raster-opacity", getOpacity());
    }
});

$("showRadar").addEventListener("change", (e) => {
    radarVisible = e.target.checked;
    frames.forEach((f) => {
        if (map.getLayer(f.id)) map.setLayoutProperty(f.id, "visibility", radarVisible ? "visible" : "none");
    });
});

$("showCoverage").addEventListener("change", (e) => {
    if (map.getLayer("coverage")) {
        map.setLayoutProperty("coverage", "visibility", e.target.checked ? "visible" : "none");
    }
});

// Dropdown kota
CITIES.forEach((c, i) => {
    const o = document.createElement("option");
    o.value = String(i);
    o.textContent = c.nama;
    $("city").appendChild(o);
});
$("city").addEventListener("change", (e) => {
    if (e.target.value === "") return;
    const c = CITIES[parseInt(e.target.value, 10)];
    flyToPoint(c.lng, c.lat, c.nama);
});

// Lokasi saya
$("locate").addEventListener("click", () => {
    if (!navigator.geolocation) { showNotice("Peramban tidak mendukung geolokasi.", 5000); return; }
    navigator.geolocation.getCurrentPosition(
        (pos) => flyToPoint(pos.coords.longitude, pos.coords.latitude, "Lokasi kamu"),
        () => showNotice("Tidak bisa mengambil lokasi. Periksa izin lokasi di peramban.", 6000)
    );
});
