// Prakiraan cuaca BMKG. Pemilik: data dan BMKG. STATUS: BELUM DIIMPLEMENTASIKAN.
//
// Langkah awal yang disarankan:
// 1. Uji dulu apakah API BMKG bisa dipanggil dari browser (masalah CORS) dengan satu fetch sederhana.
// 2. Baca dokumentasi dan ketentuan penggunaan API BMKG. Akses otomatis wajib lewat API resmi.
// 3. Isi kode wilayah (adm4) tiap kota di data/kota.js.
// 4. Cantumkan "Sumber: BMKG" di popup. Jangan mengubah atau menutupi logo/watermark BMKG.
//
// Rencana fungsi:
async function getForecast(kodeWilayah) {
    throw new Error("getForecast belum diimplementasikan");
}

function renderForecastPopup(data) {
    // TODO: ubah data prakiraan menjadi HTML untuk popup MapLibre
    return "";
}
