
const namaHalaman = "Halaman Villa Disukai"; 
let jumlahKartuTersisa = 0;                  
const statusAktif = true;                    

const pengguna = {
  nama: "Budi Santoso",
  statusMember: "VIP",
  kuotaFavorit: 10
};

function hitungStatusKoleksi(jumlah) {
  if (jumlah > 0) {
    return "Masih ada villa favorit tersimpan";
  } else {
    return "Semua villa favorit telah dihapus";
  }
}



function ambilKumpulanDataVilla() {
  const listKartu = document.querySelectorAll(".kartu-villa");
  let kumpulanData = []; // Array kosong

  listKartu.forEach(function(kartu, index) {
    const namaElem = kartu.querySelector("h3");
    const lokasiElem = kartu.querySelector(".lokasi");
    const hargaElem = kartu.querySelector(".harga");
    const btnHapus = kartu.querySelector(".tombol-hapus");

    const dataVilla = {
      id: btnHapus ? btnHapus.getAttribute("data-id") : String(index + 1),
      nama: namaElem ? namaElem.textContent.trim() : "",
      lokasi: lokasiElem ? lokasiElem.textContent.trim() : "",
      harga: hargaElem ? hargaElem.textContent.trim() : "",
      tersimpan: true // Boolean
    };

    kumpulanData.push(dataVilla);
  });

  return kumpulanData;
}

const pesanKosong = document.getElementById("pesan-kosong");
const containerVilla = document.getElementById("daftar-villa");

let daftarVillaDisukai = ambilKumpulanDataVilla();
jumlahKartuTersisa = daftarVillaDisukai.length;

function periksaKondisiHalaman() {  jumlahKartuTersisa = daftarVillaDisukai.length;

  if (jumlahKartuTersisa === 0) {
    if (pesanKosong) {
      pesanKosong.style.display = "grid"; 
    }
  } else {
    if (pesanKosong) {
      pesanKosong.style.display = "none";
    }
  }
}

function pasangEventHapus() {
  const tombolHapusList = document.querySelectorAll(".tombol-hapus");

  tombolHapusList.forEach(function(tombol) {
    tombol.addEventListener("click", function(event) {
      const idTarget = event.currentTarget.getAttribute("data-id");

      const kartu = event.currentTarget.closest(".kartu-villa");

      if (kartu) {
        kartu.remove();

        daftarVillaDisukai = daftarVillaDisukai.filter(function(item) {
          return item.id !== idTarget;
        });

        periksaKondisiHalaman();
      }
    });
  });
}

// Jalankan fungsi awal saat halaman dimuat
pasangEventHapus();
periksaKondisiHalaman();
