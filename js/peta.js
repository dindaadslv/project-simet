// Peta dasar dan kontrol peta. Pemilik: peta dan UI.
// Menyediakan: objek `map`, fungsi flyToPoint().

const map = new maplibregl.Map({
    container: "map",
    attributionControl: false,
    style: {
        version: 8,
        transition: { duration: 0, delay: 0 },
        sources: {
            osm: {
                type: "raster",
                tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
                tileSize: 256,
                maxzoom: 19,
                attribution: "&copy; OpenStreetMap contributors"
            }
        },
        layers: [
            { id: "bg", type: "background", paint: { "background-color": "#cfe3f8" } },
            { id: "osm", type: "raster", source: "osm" }
        ]
    },
    center: CONFIG.center,
    zoom: CONFIG.zoom,
    maxZoom: CONFIG.maxZoom
});

map.addControl(new maplibregl.NavigationControl(), "top-right");
map.addControl(new maplibregl.AttributionControl({
    compact: true,
    customAttribution: 'Data radar: <a href="https://www.rainviewer.com/" target="_blank" rel="noopener">RainViewer</a>'
}), "bottom-right");

// Pesan error tile ditampilkan sekali saja agar tidak membanjiri layar.
let tileErrorShown = false;
map.on("error", (e) => {
    console.warn("Map error:", e && e.error ? e.error : e);
    if (!tileErrorShown) {
        tileErrorShown = true;
        showNotice("Sebagian tile gagal dimuat. Cek koneksi internet.", 6000);
    }
});

let marker = null;

// Terbang ke koordinat, taruh penanda, dan tampilkan label opsional.
function flyToPoint(lng, lat, label) {
    if (marker) marker.remove();
    marker = new maplibregl.Marker({ color: "#0078ff" }).setLngLat([lng, lat]).addTo(map);
    if (label) marker.setPopup(new maplibregl.Popup({ offset: 24 }).setText(label));
    map.flyTo({ center: [lng, lat], zoom: 7 });
}
