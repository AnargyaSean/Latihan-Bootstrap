const form = document.querySelector("#authForm");
const loginTab = document.querySelector("#loginTab");
const registerTab = document.querySelector("#registerTab");
const bottomSwitch = document.querySelector("#bottomSwitch");
const nameGroup = document.querySelector("#nameGroup");
const fullName = document.querySelector("#fullName");
const termsGroup = document.querySelector("#termsGroup");
const agree = document.querySelector("#agree");
const formOptions = document.querySelector("#formOptions");
const password = document.querySelector("#password");
const feedback = document.querySelector("#feedback");

let mode = "login";

function setMode(nextMode) {
  mode = nextMode;
  const registering = mode === "register";

  nameGroup.classList.toggle("d-none", !registering);
  termsGroup.classList.toggle("d-none", !registering);
  formOptions.classList.toggle("d-none", registering);
  fullName.required = registering;
  agree.required = registering;
  password.autocomplete = registering ? "new-password" : "current-password";

  loginTab.classList.toggle("active", !registering);
  registerTab.classList.toggle("active", registering);
  loginTab.setAttribute("aria-selected", String(!registering));
  registerTab.setAttribute("aria-selected", String(registering));

  document.querySelector("#formTitle").textContent = registering ? "Buat akun baru" : "Senang melihatmu lagi";
  document.querySelector("#formSubtitle").textContent = registering
    ? "Isi detail berikut untuk mulai bergabung."
    : "Masuk ke akunmu untuk melanjutkan.";
  document.querySelector("#submitButton").textContent = registering ? "Buat akun" : "Masuk";
  bottomSwitch.textContent = registering ? "Masuk" : "Daftar sekarang";
  document.querySelector(".switch-prompt").firstChild.textContent =
    registering ? "Sudah punya akun? " : "Belum punya akun? ";
  feedback.textContent = "";
  feedback.classList.remove("error");
  form.classList.remove("was-validated");
}

loginTab.addEventListener("click", () => setMode("login"));
registerTab.addEventListener("click", () => setMode("register"));
bottomSwitch.addEventListener("click", () => setMode(mode === "login" ? "register" : "login"));

document.querySelector("#forgotLink").addEventListener("click", (event) => {
  event.preventDefault();
  feedback.textContent = "Fitur pemulihan kata sandi belum diaktifkan pada contoh ini.";
  feedback.classList.add("error");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  event.stopPropagation();
  form.classList.add("was-validated");

  if (!form.checkValidity()) {
    feedback.textContent = "Periksa kembali isian yang ditandai.";
    feedback.classList.add("error");
    return;
  }

  feedback.classList.remove("error");
  feedback.textContent = mode === "register"
    ? "Formulir daftar valid. Hubungkan ke server untuk membuat akun."
    : "Formulir masuk valid. Hubungkan ke server untuk melanjutkan.";
});

document.querySelector("#remember").addEventListener("change", (event) => {
  // Preferensi demo hanya berlaku selama halaman ini terbuka.
  sessionStorage.setItem("rememberDemo", String(event.target.checked));
});

const requestedMode = new URLSearchParams(window.location.search).get("mode");
if (requestedMode === "register") setMode("register");
