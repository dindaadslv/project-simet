// Fungsi pembantu kecil yang dipakai banyak modul.
const $ = (id) => document.getElementById(id);

const notice = $("notice");
let noticeTimer = null;

// Menampilkan pesan di atas peta. ms = lama tampil (kosongkan agar tetap tampil).
function showNotice(msg, ms) {
    notice.textContent = msg;
    notice.style.display = "block";
    clearTimeout(noticeTimer);
    if (ms) noticeTimer = setTimeout(() => (notice.style.display = "none"), ms);
}

// Unix time (detik) menjadi "HH:mm" WIB.
function fmtTime(unix) {
    return new Date(unix * 1000).toLocaleTimeString("en-GB", {
        hour: "2-digit", minute: "2-digit", hour12: false, timeZone: CONFIG.timeZone
    });
}
