// Mengimpor readline-sync untuk input langsung di terminal
const readlineSync = require("readline-sync");

// @ts-ignore Node.js type definitions are not configured in this project.
import { readSync } from "fs";

function question(prompt: string): string {
    console.log(prompt);
    const input: number[] = [];
    const byte = new Uint8Array(1);

    while (readSync(0, byte, 0, 1, null) > 0) {
        if (byte[0] === 10) break;
        const value = byte[0];
        if (value !== undefined && value !== 13) input.push(value);
    }

    return new TextDecoder("utf-8").decode(new Uint8Array(input));
}

// Struktur data antarmuka untuk entitas siswa
interface Siswa {
    id: string;
    nis: string;
    nama: string;
    kelas: string;
    ipa: number;
    mtk: number;
    ips: number;
    tugas: number;
    total: number;
    rata: number;
    status: string;
    catatan: string;
}
// Data awal (seed) 5 siswa
const dataAwalSiswa: Siswa[] = [
    {
        id: "S001", nis: "1001", nama: "Andi",
        kelas: "1A", ipa: 80, mtk: 85, ips: 90,
        tugas: 85, total: 0, rata: 0,
        status: "Belum dihitung", catatan: "-"
    },
    {
        id: "S002", nis: "1002", nama: "Budi",
        kelas: "1A", ipa: 75, mtk: 80, ips: 85,
        tugas: 80, total: 0, rata: 0,
        status: "Belum dihitung", catatan: "-"
    },
    {
        id: "S003", nis: "1003", nama: "Citra",
        kelas: "1B", ipa: 90, mtk: 95, ips: 85,
        tugas: 90, total: 0, rata: 0,
        status: "Belum dihitung", catatan: "-"
    },
    {
        id: "S004", nis: "1004", nama: "Dina",
        kelas: "1B", ipa: 70, mtk: 75, ips: 80,
        tugas: 75, total: 0, rata: 0,
        status: "Belum dihitung", catatan: "-"
    },
    {
        id: "S005", nis: "1005", nama: "Eko",
        kelas: "1C", ipa: 85, mtk: 90, ips: 80,
        tugas: 85, total: 0, rata: 0,
        status: "Belum dihitung", catatan: "-"
    }
];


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
        id: "S006",
        nis: "101",
        nama: "Fahrani",
        kelas: "X",
        ipa: 85,
        mtk: 90,
        ips: 88,
        tugas: 85,
        total: 263,
        rata: 87.6,
        status: "Lulus",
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
        console.log(`${index + 1}. NIS: ${siswa.nis} | Nama: ${siswa.nama} | Rata-rata: ${siswa.rata}`);
    });
}
// ==========================================
// KONTRIBUSI: FAHRANI FEYZA SETIAWAN (Progress 5)
// Fitur Delete: Hapus data berdasarkan ID dengan konfirmasi (Y/N)
// ==========================================

function hapusData(): void {
    console.log("\n--- HAPUS DATA BERDASARKAN ID ---");

    // 1. Cek apakah data masih kosong
    if (daftarSiswa.length === 0) {
        console.log(">> Peringatan: Data siswa masih kosong!");
        return;
    }

    // 2. Minta input ID dari pengguna (dibuat uppercase agar tidak sensitif huruf besar/kecil)
    const cariId: string = question("Masukkan ID siswa yang ingin dihapus: ").trim().toUpperCase();

    // 3. Cari indeks data menggunakan findIndex
    const indeksDitemukan: number = daftarSiswa.findIndex(
        (siswa: Siswa) => siswa.nis.toUpperCase() === cariId
    );

    // 4. Jika ID ditemukan (indeks bukan -1)
    if (indeksDitemukan !== -1) {
        console.log(`\nData ditemukan pada ID: ${daftarSiswa[indeksDitemukan]!.nis}`);
        
        // Konfirmasi keamanan (Y/N)
        const konfirmasi: string = question("Apakah Anda yakin ingin menghapus data ini? (Y/N): ").trim().toUpperCase();

        if (konfirmasi === "Y") {
            // Hapus objek siswa dari array penyimpanan utama
            daftarSiswa.splice(indeksDitemukan, 1);

            console.log(">> Sukses: Data siswa berhasil dihapus.");
        } else {
            console.log(">> Penghapusan data dibatalkan.");
        }
    } else {
        console.log(">> Peringatan: ID tidak ditemukan.");
    }
  }

  console.log(`\nJumlah hasil ditemukan: ${jumlahCocok}`);

  if (jumlahCocok === 0) {
    console.log("Data yang dicari tidak ditemukan.");
  }
}
