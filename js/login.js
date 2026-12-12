document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const alertBox = document.getElementById("loginAlert");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const roleSelect = document.getElementById("role");
  const btnFillDemo = document.getElementById("btnFillDemo");

  function showAlert(message, type) {
    alertBox.textContent = message;
    alertBox.className = `alert alert-${type}`;
    alertBox.hidden = false;
  }

  if (btnFillDemo) {
    btnFillDemo.addEventListener("click", () => {
      usernameInput.value = "230101001";
      passwordInput.value = "cais2026";
      roleSelect.value = "Mahasiswa";
      alertBox.hidden = true;
    });
  }

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const username = usernameInput.value.trim();
      const password = passwordInput.value.trim();
      const role = roleSelect.value;

      if (!username) {
        showAlert("NIM atau Username wajib diisi.", "error");
        usernameInput.focus();
        return;
      }

      if (password.length < 4) {
        showAlert("Kata sandi minimal terdiri dari 4 karakter.", "error");
        passwordInput.focus();
        return;
      }

      CAIS.setUser({
        username,
        role,
        loginAt: new Date().toISOString(),
      });

      showAlert(`Login berhasil sebagai ${username} (${role}). Mengalihkan ke Dashboard...`, "success");

      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 700);
    });
  }
});
