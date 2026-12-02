// ==========================================
// KONTRIBUSI: FAHRANI FEYZA SETIAWAN (Commit 3)
// Fitur: Menghubungkan fungsi Create ke Menu Utama & Komentar Blok Kode
// ==========================================

// Struktur data antarmuka untuk entitas siswa
interface Siswa {
    nis: string;
    nama: string;
    kelas: string;
    ipa: number;
    matematika: number;
    ips: number;
    nilaiTugas: number;
    totalNilai: number;
    rataRata: number;
    predikat: string;
    catatan: string;
}

// Inisialisasi array penyimpanan data siswa
const daftarSiswa: Siswa[] = [];

/**
 * Fungsi untuk menangani proses pilihan Menu 1: Tambah Data Siswa Baru.
 * Memasukkan data objek baru ke dalam array menggunakan method push.
 */
function handleTambahData(): void {
    console.log("\n========================================");
    console.log("       MENU 1: TAMBAH DATA SISWA        ");
    console.log("========================================");

    // Simulasi data input siswa baru
    const siswaBaru: Siswa = {
        nis: "101",
        nama: "Fahrani",
        kelas: "X",
        ipa: 85,
        matematika: 90,
        ips: 88,
        nilaiTugas: 85,
        totalNilai: 263,
        rataRata: 87.6,
        predikat: "Lulus",
        catatan: "Tingkatkan Prestasimu"
    };

    // Proses penyimpanan data ke array daftarSiswa menggunakan push
    daftarSiswa.push(siswaBaru);

    console.log(">> Sukses: Data siswa baru berhasil ditambahkan!");
}

// Menjalankan fungsi tambah data sebagai pengujian menu 1
handleTambahData();
// ==========================================
// KONTRIBUSI: FAHRANI FEYZA SETIAWAN (Progress 4)
// Fitur Read: Tampilkan Data & Validasi Data Kosong
// ==========================================

function handleMenuRead(): void {
    console.log("\n--- DAFTAR SELURUH DATA SISWA ---");

    // 1. Pengecekan kondisi jika data siswa masih kosong
    if (daftarSiswa.length === 0) {
        console.log(">> Peringatan: Data siswa masih kosong!");
        return;
    }

    // 2. Menampilkan seluruh data menggunakan perulangan
    daftarSiswa.forEach((siswa, index) => {
        console.log(`${index + 1}. NIS: ${siswa.nis} | Nama: ${siswa.nama} | Rata-rata: ${siswa.rataRata}`);
    });
}