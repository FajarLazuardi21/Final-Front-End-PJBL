/* ==========================================================================
   TUGAS PJBL - PEMROGRAMAN WEB JAVASCRIPT
   Sesuai Materi Guru:
   - Modul 9  : JavaScript Dasar (Variabel, Tipe Data, Operator, Object, Logika)
   - Modul 10 : Pengolahan Data (Array, Array of Object, Manipulasi Data)
   - Modul 11 : Interaktivitas (DOM dan Event Listener)
   ========================================================================== */

/* --------------------------------------------------------------------------
   [MODUL 9] JAVASCRIPT DASAR
   1. Variabel (const & let)
   2. Tipe Data (String, Number, Boolean)
   3. Operator (Perbandingan, Aritmatika, Logika)
   4. Object
   5. Logika Pemrograman (if / else)
-------------------------------------------------------------------------- */

// 1 & 2. Variabel dan Tipe Data
const namaHalaman = "Halaman Villa Disukai"; // String
let jumlahKartuTersisa = 0;                  // Number
const statusAktif = true;                    // Boolean

// 4. Object: Menyimpan profil pengguna dan preferensi
const pengguna = {
  nama: "Budi Santoso",
  statusMember: "VIP",
  kuotaFavorit: 10
};

// 3 & 5. Operator & Logika Pemrograman (Percabangan if / else)
function hitungStatusKoleksi(jumlah) {
  // Operator perbandingan (> 0)
  if (jumlah > 0) {
    return "Masih ada villa favorit tersimpan";
  } else {
    return "Semua villa favorit telah dihapus";
  }
}


/* --------------------------------------------------------------------------
   [MODUL 10] PENGOLAHAN DATA
   1. Array & Array of Object
   2. Manipulasi Kumpulan Data (.forEach, .filter, .push)
-------------------------------------------------------------------------- */

// Fungsi membaca kumpulan data kartu villa dari DOM menjadi Array of Object
function ambilKumpulanDataVilla() {
  const listKartu = document.querySelectorAll(".kartu-villa");
  let kumpulanData = []; // Array kosong

  listKartu.forEach(function(kartu, index) {
    const namaElem = kartu.querySelector("h3");
    const lokasiElem = kartu.querySelector(".lokasi");
    const hargaElem = kartu.querySelector(".harga");
    const btnHapus = kartu.querySelector(".tombol-hapus");

    // Membuat object untuk tiap villa
    const dataVilla = {
      id: btnHapus ? btnHapus.getAttribute("data-id") : String(index + 1),
      nama: namaElem ? namaElem.textContent.trim() : "",
      lokasi: lokasiElem ? lokasiElem.textContent.trim() : "",
      harga: hargaElem ? hargaElem.textContent.trim() : "",
      tersimpan: true // Boolean
    };

    // Menambahkan object ke dalam array (Modul 10)
    kumpulanData.push(dataVilla);
  });

  return kumpulanData;
}


/* --------------------------------------------------------------------------
   [MODUL 11] INTERAKTIVITAS (DOM & EVENT)
   1. Menghubungkan JS ke HTML via DOM Selector
   2. Menangani aksi pengguna menggunakan Event Listener
-------------------------------------------------------------------------- */

// 1. DOM Selector
const pesanKosong = document.getElementById("pesan-kosong");
const containerVilla = document.getElementById("daftar-villa");

// Mengambil kumpulan data awal (Array of Object)
let daftarVillaDisukai = ambilKumpulanDataVilla();
jumlahKartuTersisa = daftarVillaDisukai.length;

// Fungsi update status tampilan ketika kartu berkurang
function periksaKondisiHalaman() {
  // Operator perbandingan dan manipulasi array (Modul 9 & 10)
  jumlahKartuTersisa = daftarVillaDisukai.length;

  // Logika percabangan if-else (Modul 9)
  if (jumlahKartuTersisa === 0) {
    if (pesanKosong) {
      pesanKosong.style.display = "grid"; // Tampilkan state kosong
    }
  } else {
    if (pesanKosong) {
      pesanKosong.style.display = "none";
    }
  }
}

// 2. Event Listener: Menghapus villa dari disukai saat tombol ✕ diklik (Modul 11)
function pasangEventHapus() {
  const tombolHapusList = document.querySelectorAll(".tombol-hapus");

  tombolHapusList.forEach(function(tombol) {
    tombol.addEventListener("click", function(event) {
      // Mengambil ID villa dari atribut data-id
      const idTarget = event.currentTarget.getAttribute("data-id");

      // Mengambil elemen kartu HTML terdekat
      const kartu = event.currentTarget.closest(".kartu-villa");

      if (kartu) {
        // Manipulasi DOM: Hapus elemen kartu dari tampilan halaman
        kartu.remove();

        // Manipulasi Data Array: Hapus item dari Array of Object menggunakan .filter() (Modul 10)
        daftarVillaDisukai = daftarVillaDisukai.filter(function(item) {
          return item.id !== idTarget;
        });

        // Cek apakah data sudah habis
        periksaKondisiHalaman();
      }
    });
  });
}

// Jalankan fungsi awal saat halaman dimuat
pasangEventHapus();
periksaKondisiHalaman();
