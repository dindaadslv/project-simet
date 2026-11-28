// Daftar kota untuk lompat cepat di peta. Pemilik: data dan BMKG.
// Catatan: file ini sengaja berupa .js (bukan .json) supaya halaman bisa dibuka
// dengan klik dua kali tanpa server. Jika nanti memakai server lokal, boleh
// diubah menjadi kota.json dan dimuat dengan fetch().
// adm4 diisi nanti (kode wilayah untuk API prakiraan BMKG). Jangan menebak kodenya.
const CITIES = [
    { nama: "Jakarta", lng: 106.8456, lat: -6.2088, adm4: null },
    { nama: "Bandung", lng: 107.6191, lat: -6.9175, adm4: null },
    { nama: "Semarang", lng: 110.4167, lat: -6.9667, adm4: null },
    { nama: "Yogyakarta", lng: 110.3695, lat: -7.7956, adm4: null },
    { nama: "Surabaya", lng: 112.7521, lat: -7.2575, adm4: null },
    { nama: "Denpasar", lng: 115.2126, lat: -8.6705, adm4: null },
    { nama: "Medan", lng: 98.6722, lat: 3.5952, adm4: null },
    { nama: "Palembang", lng: 104.7754, lat: -2.9761, adm4: null },
    { nama: "Pontianak", lng: 109.3425, lat: -0.0263, adm4: null },
    { nama: "Balikpapan", lng: 116.8529, lat: -1.2379, adm4: null },
    { nama: "Makassar", lng: 119.4327, lat: -5.1477, adm4: null },
    { nama: "Manado", lng: 124.8421, lat: 1.4748, adm4: null },
    { nama: "Jayapura", lng: 140.7181, lat: -2.5337, adm4: null }
];
