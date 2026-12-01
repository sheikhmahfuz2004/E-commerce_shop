/* =========================================================
   LUXORA AUTH PAGE INTERACTIVITY
========================================================= */
let authMode = "signin"; // "signin" | "register"

const tabSignIn = document.getElementById("tabSignIn");
const tabRegister = document.getElementById("tabRegister");
const nameFieldGroup = document.getElementById("nameFieldGroup");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");
const authHeading = document.getElementById("authHeading");
const authSubtext = document.getElementById("authSubtext");
const submitBtn = document.getElementById("submitBtn");
const forgotLink = document.getElementById("forgotLink");
const rememberRow = document.getElementById("rememberRow");
const formError = document.getElementById("formError");

function showAuthToast(message) {
  const toast = document.getElementById("authToast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__authToastTimer);
  window.__authToastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function switchAuthMode(mode) {
  authMode = mode;
  formError.textContent = "";

  const isRegister = mode === "register";
  tabSignIn.classList.toggle("active", !isRegister);
  tabRegister.classList.toggle("active", isRegister);
  nameFieldGroup.classList.toggle("hidden", !isRegister);
  forgotLink.classList.toggle("hidden", isRegister);
  rememberRow.classList.toggle("hidden", isRegister);

  authHeading.textContent = isRegister ? "Create an account" : "Welcome back";
  authSubtext.textContent = isRegister
    ? "Join LUXORA Studio to save items and track orders."
    : "Enter your credentials to access your LUXORA account.";
  submitBtn.textContent = isRegister ? "Create Account" : "Sign In";
  passwordInput.setAttribute("autocomplete", isRegister ? "new-password" : "current-password");
}

tabSignIn.addEventListener("click", () => switchAuthMode("signin"));
tabRegister.addEventListener("click", () => switchAuthMode("register"));

// Show / Hide password
document.getElementById("togglePassword").addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";
  passwordInput.type = isPassword ? "text" : "password";
});

// Forgot password action
forgotLink.addEventListener("click", (e) => {
  e.preventDefault();
  const email = emailInput.value.trim();
  if (!email) {
    formError.textContent = "Please enter your email address first to reset your password.";
    emailInput.focus();
    return;
  }
  formError.textContent = "";
  showAuthToast(`Password reset link sent to ${email}`);
});

// Form validation & submit
document.getElementById("authForm").addEventListener("submit", (e) => {
  e.preventDefault();
  formError.textContent = "";

  const name = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (authMode === "register" && name.length < 2) {
    formError.textContent = "Please enter your full name.";
    fullNameInput.focus();
    return;
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formError.textContent = "Please enter a valid email address.";
    emailInput.focus();
    return;
  }

  if (password.length < 6) {
    formError.textContent = "Password must be at least 6 characters long.";
    passwordInput.focus();
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = authMode === "register" ? "Creating Account..." : "Signing In...";

  setTimeout(() => {
    showAuthToast(
      authMode === "register"
        ? `Welcome to LUXORA, ${name}! Redirecting...`
        : "Signed in successfully! Redirecting..."
    );
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1100);
  }, 600);
});

function socialLogin(provider) {
  showAuthToast(`Connecting with ${provider}...`);
  setTimeout(() => {
    window.location.href = "index.html";
  }, 1100);
}