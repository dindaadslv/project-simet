// Animasi radar: ambil frame, buat layer, putar. Pemilik: radar.
// Bergantung pada: CONFIG, map, $, showNotice, fmtTime.

let host = null;
let frames = [];        // [{time, forecast, id}]
let current = -1;
let timer = null;
let radarVisible = true;
let lastLatest = null;

const getOpacity = () => parseFloat($("opacity").value);

// Hapus semua layer dan source frame lama.
function clearFrames() {
    frames.forEach((f) => {
        if (map.getLayer(f.id)) map.removeLayer(f.id);
        if (map.getSource(f.id)) map.removeSource(f.id);
    });
    frames = [];
    current = -1;
}

// Layer cakupan radar (untuk memeriksa wilayah mana yang tercakup).
function ensureCoverage() {
    if (!host || map.getSource("coverage")) return;
    map.addSource("coverage", {
        type: "raster",
        tiles: [`${host}/v2/coverage/0/${CONFIG.tileSize}/{z}/{x}/{y}/0/0_0.png`],
        tileSize: CONFIG.tileSize,
        maxzoom: CONFIG.radarMaxZoom
    });
    map.addLayer({
        id: "coverage", type: "raster", source: "coverage",
        layout: { visibility: $("showCoverage").checked ? "visible" : "none" },
        paint: { "raster-opacity": 0.5, "raster-fade-duration": 0 }
    });
}

// Satu layer per frame. Semua dibuat di awal dengan opacity 0 supaya tile sudah
// termuat dan pergantian frame tidak berkedip.
function addFrames(list) {
    list.forEach((f) => {
        const id = `radar-${f.time}`;
        map.addSource(id, {
            type: "raster",
            tiles: [`${host}${f.path}/${CONFIG.tileSize}/{z}/{x}/{y}/${CONFIG.color}/${CONFIG.options}.png`],
            tileSize: CONFIG.tileSize,
            maxzoom: CONFIG.radarMaxZoom
        });
        map.addLayer({
            id, type: "raster", source: id,
            layout: { visibility: radarVisible ? "visible" : "none" },
            paint: { "raster-opacity": 0, "raster-fade-duration": 0 }
        });
        frames.push({ time: f.time, forecast: !!f.forecast, id });
    });
}

// Tombol jam di garis waktu.
function renderTimeline() {
    const box = $("timeline");
    box.innerHTML = "";
    frames.forEach((f, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = fmtTime(f.time);
        b.title = f.forecast ? "Prakiraan" : "Pengamatan";
        if (f.forecast) b.classList.add("forecast");
        b.addEventListener("click", () => { stop(); showFrame(i); });
        box.appendChild(b);
    });
}

function showFrame(i) {
    if (!frames.length) return;
    if (current >= 0 && frames[current] && map.getLayer(frames[current].id)) {
        map.setPaintProperty(frames[current].id, "raster-opacity", 0);
    }
    current = (i + frames.length) % frames.length;
    map.setPaintProperty(frames[current].id, "raster-opacity", getOpacity());

    const btns = $("timeline").children;
    for (let k = 0; k < btns.length; k++) btns[k].classList.toggle("active", k === current);
    const active = btns[current];
    if (active && active.scrollIntoView) active.scrollIntoView({ block: "nearest", inline: "center" });

    $("status").textContent =
        `Frame ${current + 1}/${frames.length}: ${fmtTime(frames[current].time)} WIB` +
        (frames[current].forecast ? " (prakiraan)" : "");
}

function play() {
    stop();
    timer = setInterval(() => showFrame(current + 1), parseInt($("speed").value, 10));
    $("play").textContent = "Jeda";
}

function stop() {
    if (timer) clearInterval(timer);
    timer = null;
    $("play").textContent = "Putar";
}

// Ambil data dari RainViewer lalu bangun ulang layer bila ada frame baru.
async function loadRadar(initial) {
    try {
        const res = await fetch(CONFIG.apiUrl);
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        const past = (data.radar && data.radar.past) || [];
        const nowcast = (data.radar && data.radar.nowcast) || [];
        if (!past.length) throw new Error("Tidak ada frame radar");

        const latest = past[past.length - 1].time;
        if (!initial && latest === lastLatest) return; // belum ada frame baru
        lastLatest = latest;

        const wasPlaying = initial || !!timer;
        stop();
        host = data.host;
        clearFrames();
        ensureCoverage();
        addFrames([...past, ...nowcast.map((f) => ({ ...f, forecast: true }))]);
        renderTimeline();
        showFrame(past.length - 1);   // mulai dari frame pengamatan terbaru
        if (wasPlaying) play();
    } catch (err) {
        console.error(err);
        $("status").textContent = "Gagal memuat data radar.";
        showNotice("Gagal memuat data radar: " + err.message, 8000);
    }
}
