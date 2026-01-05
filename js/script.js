// Data event
const events = [
  { nama: "Seminar Literasi Keuangan Mahasiswa", tanggal: "20 Mei 2026", lokasi: "Online" },
  { nama: "Workshop Mengelola Keuangan Pribadi", tanggal: "5 Juni 2026", lokasi: "Aula Kampus" },
  { nama: "Kelas Dasar Investasi untuk Pemula", tanggal: "18 Juni 2026", lokasi: "Online" },
  { nama: "Pelatihan Manajemen Keuangan Mahasiswa", tanggal: "2 Juli 2026", lokasi: "Ruang Seminar Fakultas" },
  { nama: "Diskusi Publik: Finansial Sehat di Usia Muda", tanggal: "15 Juli 2026", lokasi: "Hybrid" }
];

// Tampilkan event dinamis
const eventList = document.getElementById("eventList");

events.forEach(event => {
  const card = document.createElement("div");
  card.className = "event-card";
  card.innerHTML = `
    <h3>${event.nama}</h3>
    <p>📆 ${event.tanggal}</p>
    <p>📍 ${event.lokasi}</p>
    <button class="btn-daftar">Daftar Sekarang</button>
  `;
  eventList.appendChild(card);

  // Tambahkan event listener ke tombol
  const btn = card.querySelector(".btn-daftar");
  btn.addEventListener("click", () => {
    document.getElementById("eventDipilih").value = event.nama;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  });
});

// Submit form
document.getElementById("daftarForm").addEventListener("submit", function(e){
  e.preventDefault();
  const nama = document.getElementById("nama").value;
  const eventDipilih = document.getElementById("eventDipilih").value;

  if(eventDipilih === "") {
    alert("Silakan pilih event terlebih dahulu!");
    return;
  }

  document.getElementById("pesanSukses").innerText =
    `✅ Terima kasih ${nama}, Anda berhasil mendaftar di "${eventDipilih}"!`;

  this.reset();
});
