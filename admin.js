// Admin Dashboard JavaScript

// INITIAL DEFAULT DATA
const defaultVillas = [
  { id: "VIL-01", nama: "Villa Puncak Asri", lokasi: "Puncak, Bogor", harga: 1500000, kapasitas: 6, status: "Tersedia", gambar: "imghp/gambar1.jpg" },
  { id: "VIL-02", nama: "Villa Pine Forest", lokasi: "Lembang, Bandung", harga: 2200000, kapasitas: 8, status: "Tersedia", gambar: "imghp/gambar2.jpg" },
  { id: "VIL-03", nama: "Villa Batu Indah", lokasi: "Batu, Malang", harga: 1200000, kapasitas: 4, status: "Penuh", gambar: "imghp/gambar3.jpg" },
  { id: "VIL-04", nama: "Villa Green Valley", lokasi: "Cisarua, Bogor", harga: 1800000, kapasitas: 10, status: "Maintenance", gambar: "imghp/gambar4.jpg" }
];

const defaultUsers = [
  { id: "USR-01", nama: "Budi Santoso", email: "budi@gmail.com", telp: "081234567890", role: "Customer", status: "Aktif" },
  { id: "USR-02", nama: "Siti Rahma", email: "siti@gmail.com", telp: "081398765432", role: "Customer", status: "Aktif" },
  { id: "USR-03", nama: "Admin Utama", email: "admin@villa.com", telp: "081122334455", role: "Admin", status: "Aktif" },
  { id: "USR-04", nama: "Doni Pratama", email: "doni@yahoo.com", telp: "085711223344", role: "Customer", status: "Nonaktif" }
];

const defaultBookings = [
  { id: "BK-101", pemesan: "Budi Santoso", villaId: "VIL-01", villaNama: "Villa Puncak Asri", checkin: "2026-11-20", checkout: "2026-11-22", total: 3000000, status: "Selesai", tanggalBooking: "2026-11-15" },
  { id: "BK-102", pemesan: "Siti Rahma", villaId: "VIL-02", villaNama: "Villa Pine Forest", checkin: "2026-11-28", checkout: "2026-11-30", total: 4400000, status: "Dikonfirmasi", tanggalBooking: "2026-11-22" },
  { id: "BK-103", pemesan: "Doni Pratama", villaId: "VIL-03", villaNama: "Villa Batu Indah", checkin: "2026-11-25", checkout: "2026-11-26", total: 1200000, status: "Menunggu", tanggalBooking: "2026-11-24" },
  { id: "BK-104", pemesan: "Rian Hidayat", villaId: "VIL-01", villaNama: "Villa Puncak Asri", checkin: "2026-10-10", checkout: "2026-10-12", total: 3000000, status: "Selesai", tanggalBooking: "2026-10-05" },
  { id: "BK-105", pemesan: "Maya Sari", villaId: "VIL-04", villaNama: "Villa Green Valley", checkin: "2026-10-18", checkout: "2026-10-19", total: 1800000, status: "Dibatalkan", tanggalBooking: "2026-10-16" }
];

// STATE STORAGE
function loadData(key, fallback) {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : fallback;
}

function saveData(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

let villas = loadData("admin_villas", defaultVillas);
let users = loadData("admin_users", defaultUsers);
let bookings = loadData("admin_bookings", defaultBookings);

// FORMAT CURRENCY
function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(number);
}

// STATUS BADGE HELPER
function getStatusBadge(status) {
  const map = {
    "Tersedia": "badge-success",
    "Aktif": "badge-success",
    "Dikonfirmasi": "badge-info",
    "Selesai": "badge-success",
    "Menunggu": "badge-warning",
    "Penuh": "badge-warning",
    "Nonaktif": "badge-danger",
    "Dibatalkan": "badge-danger",
    "Maintenance": "badge-default"
  };
  return `<span class="badge ${map[status] || "badge-default"}">${status}</span>`;
}

// TAB NAVIGATION
const viewTitles = {
  overview: "Dashboard Ringkasan",
  villa: "Pengelolaan Data Villa",
  user: "Pengelolaan Data User",
  booking: "Pengelolaan Data Booking",
  laporan: "Laporan Transaksi & Pendapatan"
};

function switchTab(viewName) {
  document.querySelectorAll(".view-section").forEach(sec => sec.classList.remove("active"));
  document.querySelectorAll(".menu-item").forEach(item => item.classList.remove("active"));

  const targetView = document.getElementById(`view-${viewName}`);
  const targetMenu = document.querySelector(`.menu-item[data-view="${viewName}"]`);

  if (targetView) targetView.classList.add("active");
  if (targetMenu) targetMenu.classList.add("active");

  const titleElem = document.getElementById("page-title");
  if (titleElem && viewTitles[viewName]) {
    titleElem.textContent = viewTitles[viewName];
  }

  // Refresh tab content
  if (viewName === "overview") renderOverview();
  if (viewName === "villa") renderVillaTable();
  if (viewName === "user") renderUserTable();
  if (viewName === "booking") renderBookingTable();
  if (viewName === "laporan") filterLaporan();
}

// SIDEBAR EVENTS
document.querySelectorAll(".sidebar-menu .menu-item").forEach(item => {
  item.addEventListener("click", e => {
    e.preventDefault();
    const view = item.getAttribute("data-view");
    switchTab(view);
  });
});

// MOBILE MENU TOGGLE
const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.querySelector(".sidebar");
if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });
}

// ==================== 1. OVERVIEW ====================
function renderOverview() {
  document.getElementById("stat-total-villa").textContent = villas.length;
  document.getElementById("stat-total-user").textContent = users.length;
  document.getElementById("stat-total-booking").textContent = bookings.length;

  // Calculate completed revenue
  const totalRevenue = bookings
    .filter(b => b.status === "Selesai" || b.status === "Dikonfirmasi")
    .reduce((acc, curr) => acc + Number(curr.total || 0), 0);
  document.getElementById("stat-total-revenue").textContent = formatRupiah(totalRevenue);

  // Render recent 4 bookings
  const recent = [...bookings].reverse().slice(0, 4);
  const tbody = document.getElementById("overview-booking-list");
  tbody.innerHTML = recent.map(b => `
    <tr>
      <td><strong>${b.id}</strong></td>
      <td>${b.pemesan}</td>
      <td>${b.villaNama}</td>
      <td>${b.checkin}</td>
      <td>${getStatusBadge(b.status)}</td>
    </tr>
  `).join("");
}

// ==================== 2. DATA VILLA ====================
function renderVillaTable(search = "") {
  const tbody = document.getElementById("villa-table-body");
  const filtered = villas.filter(v =>
    v.nama.toLowerCase().includes(search.toLowerCase()) ||
    v.lokasi.toLowerCase().includes(search.toLowerCase())
  );

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 24px; color: var(--text-muted);">Data villa tidak ditemukan.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(v => `
    <tr>
      <td><img src="${v.gambar || 'imghp/gambar1.jpg'}" alt="${v.nama}" class="table-thumb" onerror="this.src='imghp/gambar1.jpg'"></td>
      <td><strong>${v.nama}</strong><br><small style="color:var(--text-muted);">${v.id}</small></td>
      <td>${v.lokasi}</td>
      <td>${formatRupiah(v.harga)}</td>
      <td>${v.kapasitas} Orang</td>
      <td>${getStatusBadge(v.status)}</td>
      <td>
        <div class="action-buttons">
          <button class="btn btn-sm btn-edit" onclick="editVilla('${v.id}')">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteVilla('${v.id}')">Hapus</button>
        </div>
      </td>
    </tr>
  `).join("");
}

function openModalVilla(isEdit = false) {
  document.getElementById("modal-villa-title").textContent = isEdit ? "Edit Data Villa" : "Tambah Villa Baru";
  if (!isEdit) {
    document.getElementById("form-villa").reset();
    document.getElementById("villa-id").value = "";
  }
  openModal("modal-villa");
}

function editVilla(id) {
  const item = villas.find(v => v.id === id);
  if (!item) return;

  document.getElementById("villa-id").value = item.id;
  document.getElementById("villa-nama").value = item.nama;
  document.getElementById("villa-lokasi").value = item.lokasi;
  document.getElementById("villa-kapasitas").value = item.kapasitas;
  document.getElementById("villa-harga").value = item.harga;
  document.getElementById("villa-status").value = item.status;
  document.getElementById("villa-gambar").value = item.gambar || "";

  openModalVilla(true);
}

function saveVilla(e) {
  e.preventDefault();
  const id = document.getElementById("villa-id").value;
  const nama = document.getElementById("villa-nama").value;
  const lokasi = document.getElementById("villa-lokasi").value;
  const kapasitas = parseInt(document.getElementById("villa-kapasitas").value, 10);
  const harga = parseInt(document.getElementById("villa-harga").value, 10);
  const status = document.getElementById("villa-status").value;
  const gambar = document.getElementById("villa-gambar").value || "imghp/gambar1.jpg";

  if (id) {
    // Update
    const idx = villas.findIndex(v => v.id === id);
    if (idx !== -1) {
      villas[idx] = { ...villas[idx], nama, lokasi, kapasitas, harga, status, gambar };
    }
  } else {
    // Create
    const newId = "VIL-" + String(Date.now()).slice(-4);
    villas.push({ id: newId, nama, lokasi, kapasitas, harga, status, gambar });
  }

  saveData("admin_villas", villas);
  closeModal("modal-villa");
  renderVillaTable();
  renderOverview();
}

function deleteVilla(id) {
  if (confirm(`Yakin ingin menghapus villa dengan ID: ${id}?`)) {
    villas = villas.filter(v => v.id !== id);
    saveData("admin_villas", villas);
    renderVillaTable();
    renderOverview();
  }
}

// Villa search listener
document.getElementById("search-villa")?.addEventListener("input", e => {
  renderVillaTable(e.target.value);
});

// ==================== 3. DATA USER ====================
function renderUserTable(search = "") {
  const tbody = document.getElementById("user-table-body");
  const filtered = users.filter(u =>
    u.nama.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 24px; color: var(--text-muted);">Data user tidak ditemukan.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(u => `
    <tr>
      <td><strong>${u.nama}</strong></td>
      <td>${u.email}</td>
      <td>${u.telp}</td>
      <td><span class="badge ${u.role === 'Admin' ? 'badge-info' : 'badge-default'}">${u.role}</span></td>
      <td>${getStatusBadge(u.status)}</td>
      <td>
        <div class="action-buttons">
          <button class="btn btn-sm btn-edit" onclick="editUser('${u.id}')">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteUser('${u.id}')">Hapus</button>
        </div>
      </td>
    </tr>
  `).join("");
}

function openModalUser(isEdit = false) {
  document.getElementById("modal-user-title").textContent = isEdit ? "Edit Data User" : "Tambah User Baru";
  if (!isEdit) {
    document.getElementById("form-user").reset();
    document.getElementById("user-id").value = "";
  }
  openModal("modal-user");
}

function editUser(id) {
  const u = users.find(x => x.id === id);
  if (!u) return;

  document.getElementById("user-id").value = u.id;
  document.getElementById("user-nama").value = u.nama;
  document.getElementById("user-email").value = u.email;
  document.getElementById("user-telp").value = u.telp;
  document.getElementById("user-role").value = u.role;
  document.getElementById("user-status").value = u.status;

  openModalUser(true);
}

function saveUser(e) {
  e.preventDefault();
  const id = document.getElementById("user-id").value;
  const nama = document.getElementById("user-nama").value;
  const email = document.getElementById("user-email").value;
  const telp = document.getElementById("user-telp").value;
  const role = document.getElementById("user-role").value;
  const status = document.getElementById("user-status").value;

  if (id) {
    const idx = users.findIndex(u => u.id === id);
    if (idx !== -1) {
      users[idx] = { ...users[idx], nama, email, telp, role, status };
    }
  } else {
    const newId = "USR-" + String(Date.now()).slice(-4);
    users.push({ id: newId, nama, email, telp, role, status });
  }

  saveData("admin_users", users);
  closeModal("modal-user");
  renderUserTable();
  renderOverview();
}

function deleteUser(id) {
  if (confirm(`Yakin ingin menghapus user ${id}?`)) {
    users = users.filter(u => u.id !== id);
    saveData("admin_users", users);
    renderUserTable();
    renderOverview();
  }
}

document.getElementById("search-user")?.addEventListener("input", e => {
  renderUserTable(e.target.value);
});

// ==================== 4. DATA BOOKING ====================
function renderBookingTable() {
  const tbody = document.getElementById("booking-table-body");
  const search = document.getElementById("search-booking")?.value.toLowerCase() || "";
  const filterStatus = document.getElementById("filter-booking-status")?.value || "all";

  const filtered = bookings.filter(b => {
    const matchSearch =
      b.id.toLowerCase().includes(search) ||
      b.pemesan.toLowerCase().includes(search) ||
      b.villaNama.toLowerCase().includes(search);
    const matchStatus = (filterStatus === "all") || (b.status === filterStatus);
    return matchSearch && matchStatus;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 24px; color: var(--text-muted);">Data booking tidak ditemukan.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(b => `
    <tr>
      <td><strong>${b.id}</strong></td>
      <td>${b.pemesan}</td>
      <td>${b.villaNama}</td>
      <td>${b.checkin} s/d ${b.checkout}</td>
      <td>${formatRupiah(b.total)}</td>
      <td>${getStatusBadge(b.status)}</td>
      <td>
        <div class="action-buttons">
          <button class="btn btn-sm btn-edit" onclick="openModalBookingStatus('${b.id}')">Ubah Status</button>
          <button class="btn btn-sm btn-danger" onclick="deleteBooking('${b.id}')">Hapus</button>
        </div>
      </td>
    </tr>
  `).join("");
}

function openModalBookingStatus(id) {
  const b = bookings.find(x => x.id === id);
  if (!b) return;

  document.getElementById("booking-id").value = b.id;
  document.getElementById("booking-summary-text").textContent = `ID: ${b.id} - ${b.pemesan} (${b.villaNama})`;
  document.getElementById("booking-status-select").value = b.status;

  openModal("modal-booking");
}

function saveBookingStatus(e) {
  e.preventDefault();
  const id = document.getElementById("booking-id").value;
  const status = document.getElementById("booking-status-select").value;

  const idx = bookings.findIndex(b => b.id === id);
  if (idx !== -1) {
    bookings[idx].status = status;
    saveData("admin_bookings", bookings);
    closeModal("modal-booking");
    renderBookingTable();
    renderOverview();
  }
}

function deleteBooking(id) {
  if (confirm(`Yakin ingin menghapus pesanan ${id}?`)) {
    bookings = bookings.filter(b => b.id !== id);
    saveData("admin_bookings", bookings);
    renderBookingTable();
    renderOverview();
  }
}

document.getElementById("search-booking")?.addEventListener("input", renderBookingTable);

// ==================== 5. DATA LAPORAN ====================
function filterLaporan() {
  const selectedMonth = document.getElementById("laporan-bulan")?.value || "all";
  const periodeText = document.getElementById("laporan-periode-text");

  let filtered = bookings;
  if (selectedMonth !== "all") {
    filtered = bookings.filter(b => (b.tanggalBooking || "").startsWith(selectedMonth));
    const opt = document.querySelector(`#laporan-bulan option[value="${selectedMonth}"]`);
    periodeText.textContent = opt ? opt.textContent : selectedMonth;
  } else {
    periodeText.textContent = "Semua Waktu";
  }

  const totalTransaksi = filtered.length;
  const totalSelesai = filtered.filter(b => b.status === "Selesai").length;
  const totalPemasukan = filtered
    .filter(b => b.status === "Selesai" || b.status === "Dikonfirmasi")
    .reduce((acc, curr) => acc + Number(curr.total || 0), 0);

  document.getElementById("lap-total-transaksi").textContent = totalTransaksi;
  document.getElementById("lap-total-selesai").textContent = totalSelesai;
  document.getElementById("lap-total-pendapatan").textContent = formatRupiah(totalPemasukan);

  const tbody = document.getElementById("laporan-table-body");
  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 24px; color: var(--text-muted);">Tidak ada data laporan pada periode ini.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(b => `
    <tr>
      <td>${b.id}</td>
      <td>${b.tanggalBooking || b.checkin}</td>
      <td>${b.pemesan}</td>
      <td>${b.villaNama}</td>
      <td>${getStatusBadge(b.status)}</td>
      <td>${formatRupiah(b.total)}</td>
    </tr>
  `).join("");
}

// ==================== MODAL UTILITY ====================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add("show");
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove("show");
}

window.addEventListener("click", e => {
  if (e.target.classList.contains("modal")) {
    e.target.classList.remove("show");
  }
});

// INITIAL RUN
document.addEventListener("DOMContentLoaded", () => {
  renderOverview();
  renderVillaTable();
  renderUserTable();
  renderBookingTable();
  filterLaporan();
});
