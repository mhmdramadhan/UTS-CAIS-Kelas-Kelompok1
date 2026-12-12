/**
 * Utilitas global CAIS:
 * - Penyimpanan data mahasiswa default di localStorage
 * - Manajemen sesi login sederhana
 * - Tampilan badge pengguna di navbar
 */
const CAIS = (() => {
  const STUDENTS_KEY = "cais_students_v1";
  const USER_KEY = "cais_current_user";

  const DEFAULT_STUDENTS = [
    {
      nim: "230101001",
      nama: "Ahmad Fauzan",
      prodi: "Teknik Informatika",
      semester: 5,
      ipk: 3.78,
      status: "Aktif",
    },
    {
      nim: "230101002",
      nama: "Siti Rahmawati",
      prodi: "Sistem Informasi",
      semester: 5,
      ipk: 3.85,
      status: "Aktif",
    },
    {
      nim: "230101003",
      nama: "Budi Santoso",
      prodi: "Teknik Informatika",
      semester: 3,
      ipk: 3.42,
      status: "Aktif",
    },
    {
      nim: "230101004",
      nama: "Nadia Putri Lestari",
      prodi: "Ilmu Komputer",
      semester: 7,
      ipk: 3.91,
      status: "Aktif",
    },
    {
      nim: "230101005",
      nama: "Dimas Pratama",
      prodi: "Sistem Informasi",
      semester: 5,
      ipk: 3.25,
      status: "Cuti",
    },
  ];

  function getStudents() {
    try {
      const raw = localStorage.getItem(STUDENTS_KEY);
      if (!raw) {
        localStorage.setItem(STUDENTS_KEY, JSON.stringify(DEFAULT_STUDENTS));
        return [...DEFAULT_STUDENTS];
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...DEFAULT_STUDENTS];
    } catch {
      return [...DEFAULT_STUDENTS];
    }
  }

  function saveStudents(students) {
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
  }

  function getUser() {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function setUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  function logout() {
    localStorage.removeItem(USER_KEY);
  }

  function renderNavUser() {
    const container = document.getElementById("navUserBadge");
    if (!container) return;

    const user = getUser();
    if (user && user.username) {
      container.innerHTML = `
        <span class="user-chip">${escapeHtml(user.username)}</span>
        <button type="button" class="btn btn-sm btn-outline" id="btnNavLogout">Keluar</button>
      `;
      const logoutBtn = document.getElementById("btnNavLogout");
      if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
          logout();
          window.location.reload();
        });
      }
    } else {
      container.innerHTML = `<span class="muted">Mode Tamu</span>`;
    }
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = String(text);
    return div.innerHTML;
  }

  return {
    getStudents,
    saveStudents,
    getUser,
    setUser,
    logout,
    renderNavUser,
    escapeHtml,
  };
})();

document.addEventListener("DOMContentLoaded", () => {
  CAIS.renderNavUser();
});
