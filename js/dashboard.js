document.addEventListener("DOMContentLoaded", () => {
  const user = CAIS.getUser();
  const greetingEl = document.getElementById("dashboardGreeting");
  const subtextEl = document.getElementById("dashboardSubtext");

  if (user && user.username) {
    greetingEl.textContent = `Selamat Datang, ${user.username}`;
    subtextEl.textContent = `Peran aktif: ${user.role} — Ringkasan Informasi Akademik TA 2026/2027.`;
  }

  // Hitung statistik langsung dari data mahasiswa
  const students = CAIS.getStudents();
  const activeCount = students.filter((s) => s.status === "Aktif").length;
  const avgIpk =
    students.length > 0
      ? students.reduce((acc, s) => acc + Number(s.ipk || 0), 0) / students.length
      : 0;

  document.getElementById("statTotalMahasiswa").textContent = students.length;
  document.getElementById("statAktifNote").textContent = `${activeCount} mahasiswa berstatus aktif`;
  document.getElementById("statAvgIpk").textContent = avgIpk.toFixed(2);

  const schedules = [
    {
      course: "Praktikum Collaborative Computing",
      time: "Senin, 08:00 - 10:30",
      room: "Lab Komputer 2",
      lecturer: "Hartanto SN, S.Kom., M.Kom",
    },
    {
      course: "Pemrograman Web Lanjut",
      time: "Rabu, 10:30 - 12:30",
      room: "Ruang 304",
      lecturer: "Tim Pengajar TI",
    },
    {
      course: "Rekayasa Perangkat Lunak",
      time: "Jumat, 13:30 - 15:30",
      room: "Ruang 201",
      lecturer: "Tim Pengajar SI",
    },
  ];

  const scheduleList = document.getElementById("scheduleList");
  scheduleList.innerHTML = schedules
    .map(
      (item) => `
      <li class="schedule-item">
        <div class="schedule-top">
          <span>${CAIS.escapeHtml(item.course)}</span>
          <span class="schedule-meta">${CAIS.escapeHtml(item.time)}</span>
        </div>
        <div class="schedule-meta">${CAIS.escapeHtml(item.room)} &bull; ${CAIS.escapeHtml(item.lecturer)}</div>
      </li>
    `
    )
    .join("");

  const announcements = [
    {
      title: "Pelaksanaan UTS Praktikum Collaborative Computing",
      date: "12 Desember 2026",
      desc: "Pengumpulan tautan repository GitHub, workspace Trello, dan dokumentasi proyek CAIS.",
    },
    {
      title: "Batas Pengisian KRS Susulan",
      date: "18 Desember 2026",
      desc: "Mahasiswa yang belum melakukan validasi KRS harap menghubungi dosen pembimbing akademik.",
    },
    {
      title: "Pembaruan Data Biodata Mahasiswa",
      date: "20 Desember 2026",
      desc: "Pastikan NIM, program studi, dan status keaktifan sudah sesuai pada menu Data Mahasiswa.",
    },
  ];

  const announcementList = document.getElementById("announcementList");
  announcementList.innerHTML = announcements
    .map(
      (item) => `
      <li class="announcement-item">
        <div class="announcement-title">${CAIS.escapeHtml(item.title)}</div>
        <div class="announcement-date">${CAIS.escapeHtml(item.date)}</div>
        <p class="muted" style="font-size: 0.88rem; margin-top: 0.25rem;">${CAIS.escapeHtml(item.desc)}</p>
      </li>
    `
    )
    .join("");
});
