const demoAccount = {
  identifier: "demo@loanmatch.vn",
  password: "LoanMatch@2026"
};

const form = document.querySelector("#login-form");
const identifierInput = document.querySelector("#login-identifier");
const passwordInput = document.querySelector("#login-password");
const togglePassword = document.querySelector("#toggle-password");
const message = document.querySelector("#form-message");
const strengthLabel = document.querySelector("#strength-label");
const strengthFill = document.querySelector("#strength-meter-fill");
const roleButtons = document.querySelectorAll(".role-option");
let selectedRole = "borrower";

function getPasswordChecks(password) {
  return [
    password.length >= 12,
    /[A-Z]/.test(password),
    /[a-z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password)
  ];
}

passwordInput.addEventListener("input", () => {
  const checks = getPasswordChecks(passwordInput.value);
  const score = checks.filter(Boolean).length;
  const labels = ["Chưa nhập", "Rất yếu", "Yếu", "Trung bình", "Khá mạnh", "Mạnh"];
  const colors = ["#e8edf4", "#d64545", "#e07832", "#d2a42e", "#36a36b", "#13a66b"];

  strengthLabel.textContent = passwordInput.value ? labels[score] : labels[0];
  strengthLabel.style.color = passwordInput.value ? colors[score] : "#8995a8";
  strengthFill.style.width = `${score * 20}%`;
  strengthFill.style.backgroundColor = colors[score];
});

togglePassword.addEventListener("click", () => {
  const showPassword = passwordInput.type === "password";
  passwordInput.type = showPassword ? "text" : "password";
  togglePassword.setAttribute("aria-pressed", String(showPassword));
  togglePassword.setAttribute("aria-label", showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu");
});

roleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedRole = button.dataset.role;
    roleButtons.forEach((roleButton) => {
      const isSelected = roleButton === button;
      roleButton.classList.toggle("is-selected", isSelected);
      roleButton.setAttribute("aria-pressed", String(isSelected));
    });
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  message.classList.remove("is-success");

  const passwordIsStrong = getPasswordChecks(passwordInput.value).every(Boolean);
  if (!passwordIsStrong) {
    message.textContent = "Mật khẩu chưa đủ mạnh. Hãy dùng ít nhất 12 ký tự gồm chữ hoa, chữ thường, số và ký tự đặc biệt.";
    passwordInput.focus();
    return;
  }

  const identifier = identifierInput.value.trim().toLowerCase();
  if (identifier !== demoAccount.identifier || passwordInput.value !== demoAccount.password) {
    message.textContent = "Email hoặc mật khẩu chưa chính xác. Hãy dùng tài khoản demo hiển thị bên dưới.";
    return;
  }

  message.classList.add("is-success");
  message.textContent = "Đăng nhập thành công. Đang chuyển đến danh sách sản phẩm…";
  window.location.assign("pages/products/Tất cả/Tất cả sản phẩm.html");
});
