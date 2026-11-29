/* ==========================================================================
   TUGAS PJBL - PEMROGRAMAN WEB JAVASCRIPT
   Sesuai Silabus Materi:
   - Modul 9  : JavaScript Dasar (Variabel, Tipe Data, Operator, Object, Logika)
   - Modul 10 : Pengolahan Data (Array, Array of Object, Manipulasi Data)
   - Modul 11 : Interaktivitas (DOM dan Event Listener)
   ========================================================================== */

/* --------------------------------------------------------------------------
   [MODUL 9] JAVASCRIPT DASAR
   1. Variabel (const & let)
   2. Tipe Data (String, Number, Boolean)
   3. Operator (Aritmatika, Perbandingan, Logika)
   4. Object
   5. Logika Pemrograman (if / else)
-------------------------------------------------------------------------- */

// 1 & 2. Variabel dan Tipe Data
const namaModul = "Interaktivitas Halaman Disukai"; // String
let jumlahVillaTampil = 0;                         // Number
const fiturAktif = true;                           // Boolean

// 4. Object: Informasi konfigurasi halaman
const configHalaman = {
  halaman: "Disukai",
  maksimalKarakterCari: 50,
  mataUang: "IDR"
};

// 3 & 5. Operator dan Logika Pemrograman (Percabangan if / else)
function cekKelayakanHarga(harga) {
  // Operator perbandingan (>=) dan operator logika
  if (harga >= 2000000) {
    return "Villa Premium";
  } else {
    return "Villa Hemat";
  }
}


/* --------------------------------------------------------------------------
   [MODUL 10] PENGOLAHAN DATA
   1. Array & Array of Object
   2. Manipulasi Kumpulan Data (.forEach, .filter, manipulasi array)
-------------------------------------------------------------------------- */

// Array of Object: Mengambil kumpulan data awal dari kartu villa di DOM
function ambilDataDariDOM() {
  const kartuElements = document.querySelectorAll(".kartu-villa");
  let kumpulanData = []; // Array kosong

  kartuElements.forEach(function(kartu, index) {
    const namaElem = kartu.querySelector("h3");
    const lokasiElem = kartu.querySelector(".lokasi");
    const hargaElem = kartu.querySelector(".harga");
    const btnHapus = kartu.querySelector(".tombol-hapus");

    // Membuat object dari tiap kartu
    const objVilla = {
      index: index,
      element: kartu,
      id: btnHapus ? btnHapus.getAttribute("data-id") : index,
      nama: namaElem ? namaElem.textContent.toLowerCase() : "",
      lokasi: lokasiElem ? lokasiElem.textContent.toLowerCase() : "",
      tampil: true // Boolean
    };

    // Memasukkan object ke dalam array (Manipulasi kumpulan data)
    kumpulanData.push(objVilla);
  });

  return kumpulanData;
}


/* --------------------------------------------------------------------------
   [MODUL 11] INTERAKTIVITAS (DOM & EVENT)
   1. Menghubungkan JS ke HTML via DOM Selector
   2. Menangani aksi pengguna menggunakan Event Listener
-------------------------------------------------------------------------- */

// 1. DOM Selector
const inputCari = document.getElementById("input-cari");
const infoRingkasan = document.getElementById("info-ringkasan");
const pesanKosong = document.getElementById("pesan-kosong");
const containerVilla = document.getElementById("daftar-villa");

// Ambil array of object dari elemen HTML yang ada
let dataVillaAktif = ambilDataDariDOM();

// Fungsi untuk memperbarui ringkasan data di layar
function perbaruiRingkasan() {
  // Filter array of object: hitung yang masih berstatus tampil (Modul 10)
  const villaTerlihat = dataVillaAktif.filter(function(item) {
    return item.tampil === true;
  });

  jumlahVillaTampil = villaTerlihat.length;

  // DOM manipulation: update teks info ringkasan
  if (infoRingkasan) {
    infoRingkasan.textContent = "Menampilkan " + jumlahVillaTampil + " villa disukai";
  }

  // Logika percabangan if-else jika tidak ada villa yang cocok (Modul 9 & 11)
  if (jumlahVillaTampil === 0) {
    if (pesanKosong) pesanKosong.style.display = "grid";
  } else {
    if (pesanKosong) pesanKosong.style.display = "none";
  }
}

// 2. Event Listener: Pencarian Real-time saat mengetik (Modul 11)
if (inputCari) {
  inputCari.addEventListener("input", function(event) {
    const kataKunci = event.target.value.toLowerCase().trim();

    // Manipulasi data array dengan .forEach dan logika if-else (Modul 10 & 9)
    dataVillaAktif.forEach(function(item) {
      // Cek apakah nama atau lokasi mengandung kata kunci pencarian
      const cocok = item.nama.includes(kataKunci) || item.lokasi.includes(kataKunci);

      if (cocok) {
        item.tampil = true;
        item.element.style.display = ""; // Tampilkan di HTML
      } else {
        item.tampil = false;
        item.element.style.display = "none"; // Sembunyikan dari HTML
      }
    });

    perbaruiRingkasan();
  });
}

// 2. Event Listener: Menghapus villa dari disukai saat tombol ✕ diklik (Modul 11)
function pasangEventTombolHapus() {
  const tombolHapusList = document.querySelectorAll(".tombol-hapus");

  tombolHapusList.forEach(function(tombol) {
    tombol.addEventListener("click", function(event) {
      // Mengambil elemen kartu induk
      const kartu = event.currentTarget.closest(".kartu-villa");
      const idTarget = event.currentTarget.getAttribute("data-id");

      if (kartu) {
        // Manipulasi DOM: Hapus elemen kartu dari tampilan
        kartu.remove();

        // Manipulasi Array: Keluarkan item yang dihapus dari array of object (Modul 10)
        dataVillaAktif = dataVillaAktif.filter(function(item) {
          return item.id !== idTarget;
        });

        // Perbarui jumlah ringkasan
        perbaruiRingkasan();
      }
    });
  });
}

// Inisialisasi awal
pasangEventTombolHapus();
perbaruiRingkasan();
