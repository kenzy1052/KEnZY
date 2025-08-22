document.addEventListener("DOMContentLoaded", () => {
  // Login Form Validation
  const loginForm = document.getElementById("login-form");
  loginForm.addEventListener("submit", (e) => {
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value.trim();

    if (!email || !password) {
      e.preventDefault();
      alert("Please fill in all login fields.");
    }
  });

  // Registration Form Validation
  const registerForm = document.getElementById("register-form");
  registerForm.addEventListener("submit", (e) => {
    const fullname = document.getElementById("register-fullname").value.trim();
    const email = document.getElementById("register-email").value.trim();
    const password = document.getElementById("register-password").value.trim();

    if (!fullname || !email || !password) {
      e.preventDefault();
      alert("Please fill in all registration fields.");
    }
  });
});
