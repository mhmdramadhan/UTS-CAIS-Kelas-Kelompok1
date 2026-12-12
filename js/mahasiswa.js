document.addEventListener("DOMContentLoaded", () => {
  const tableBody = document.getElementById("mahasiswaTableBody");
  const searchInput = document.getElementById("searchInput");
  const statusFilter = document.getElementById("statusFilter");
  const countBadge = document.getElementById("studentCountBadge");
  const addForm = document.getElementById("addStudentForm");
  const btnResetData = document.getElementById("btnResetData");

  function renderTable() {
    const keyword = searchInput.value.trim().toLowerCase();
    const status = statusFilter.value;
    const students = CAIS.getStudents();

    const filtered = students.filter((item) => {
      const matchKeyword =
        !keyword ||
        item.nim.toLowerCase().includes(keyword) ||
        item.nama.toLowerCase().includes(keyword) ||
        item.prodi.toLowerCase().includes(keyword);
      const matchStatus = status === "ALL" || item.status === status;
      return matchKeyword && matchStatus;
    });

    countBadge.textContent = `${filtered.length} Data`;

    if (filtered.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="8" class="empty-row">Tidak ada data mahasiswa yang sesuai filter.</td>
        </tr>
      `;
      return;
    }

    tableBody.innerHTML = filtered
      .map((item, idx) => {
        const badgeClass = item.status === "Aktif" ? "badge-success" : "badge-warning";
        return `
          <tr>
            <td>${idx + 1}</td>
            <td><code>${CAIS.escapeHtml(item.nim)}</code></td>
            <td><strong>${CAIS.escapeHtml(item.nama)}</strong></td>
            <td>${CAIS.escapeHtml(item.prodi)}</td>
            <td>${CAIS.escapeHtml(item.semester)}</td>
            <td>${Number(item.ipk).toFixed(2)}</td>
            <td><span class="badge ${badgeClass}">${CAIS.escapeHtml(item.status)}</span></td>
            <td>
              <button
                type="button"
                class="btn btn-sm btn-danger-outline btn-delete"
                data-nim="${CAIS.escapeHtml(item.nim)}"
              >
                Hapus
              </button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  tableBody.addEventListener("click", (event) => {
    const btn = event.target.closest(".btn-delete");
    if (!btn) return;

    const nimToDelete = btn.dataset.nim;
    const updated = CAIS.getStudents().filter((s) => s.nim !== nimToDelete);
    CAIS.saveStudents(updated);
    renderTable();
  });

  addForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nim = document.getElementById("inputNim").value.trim();
    const nama = document.getElementById("inputNama").value.trim();
    const prodi = document.getElementById("inputProdi").value;
    const semester = Number(document.getElementById("inputSemester").value);
    const ipk = Number(document.getElementById("inputIpk").value);
    const status = document.getElementById("inputStatus").value;

    if (!nim || !nama) return;

    const students = CAIS.getStudents();
    if (students.some((s) => s.nim === nim)) {
      alert(`NIM ${nim} sudah terdaftar.`);
      return;
    }

    students.push({ nim, nama, prodi, semester, ipk, status });
    CAIS.saveStudents(students);
    addForm.reset();
    renderTable();
  });

  if (btnResetData) {
    btnResetData.addEventListener("click", () => {
      const confirmed = confirm(
        "Apakah Anda yakin ingin mereset data mahasiswa ke data default?"
      );
      if (!confirmed) return;

      localStorage.removeItem("cais_students_v1");
      searchInput.value = "";
      statusFilter.value = "ALL";
      renderTable();
    });
  }

  searchInput.addEventListener("input", renderTable);
  statusFilter.addEventListener("change", renderTable);

  renderTable();
});
