import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import { auth, db } from "./firebase.js";

// Simpan sesi sementara agar halaman lama tetap bisa membacanya
function saveSession(user, name) {
  localStorage.setItem("eoe_session", JSON.stringify({
    name: name,
    email: user.email,
    uid: user.uid
  }));
}

// Arahkan pengguna setelah login
function redirectAfterLogin() {
  const params = new URLSearchParams(location.search);
  const redirect = params.get("redirect");

  const allowed = [
    "checkout.html",
    "cart.html",
    "account.html",
    "orders.html"
  ];

  location.href = allowed.includes(redirect)
    ? redirect
    : "account.html";
}

// Simpan profil pengguna ke Firestore
async function saveUserProfile(user, name) {
  const userRef = doc(db, "users", user.uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    await setDoc(userRef, {
      name: name,
      email: user.email,
      role: "customer",
      createdAt: serverTimestamp()
    });
  }
}

// Tampilkan pesan error
function showError(box, error) {
  let message = "Terjadi kesalahan. Silakan coba lagi.";

  if (error.code === "auth/email-already-in-use") {
    message = "Email sudah terdaftar. Silakan login.";
  } else if (error.code === "auth/invalid-email") {
    message = "Format email tidak valid.";
  } else if (
    error.code === "auth/invalid-credential" ||
    error.code === "auth/wrong-password" ||
    error.code === "auth/user-not-found"
  ) {
    message = "Email atau password salah.";
  } else if (error.code === "auth/weak-password") {
    message = "Password minimal 6 karakter.";
  } else if (error.code === "auth/popup-closed-by-user") {
    message = "Login Google dibatalkan.";
  }

  box.innerHTML = 
  `<div class="bg-red-100 text-red-700 border border-red-300 rounded-md p-3 mb-4 text-sm"> ${message}</div>`;

  console.error(error);
}

// Inisialisasi form
document.addEventListener("DOMContentLoaded", function () {

  // ===== REGISTER =====
  const registerForm = document.getElementById("registerForm");

  if (registerForm) {
    const alertBox = document.getElementById("registerAlert");
    const password = registerForm.password;
    const confirm = registerForm.confirm;

    function checkMatch() {
      confirm.setCustomValidity(
        confirm.value === password.value ? "" : "Password tidak sama"
      );
    }

    password.addEventListener("input", checkMatch);
    confirm.addEventListener("input", checkMatch);

    registerForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      checkMatch();
      registerForm.classList.add("was-validated");

      if (!registerForm.checkValidity()) return;

      const name = registerForm.fullname.value.trim();
      const email = registerForm.email.value.trim().toLowerCase();
      const pass = password.value;

      try {
        const result = await createUserWithEmailAndPassword(
          auth,
          email,
          pass
        );

        await updateProfile(result.user, {
          displayName: name
        });

        await saveUserProfile(result.user, name);

        saveSession(result.user, name);
        redirectAfterLogin();

      } catch (error) {
        showError(alertBox, error);
      }
    });
  }

  // ===== LOGIN EMAIL =====
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    const alertBox = document.getElementById("loginAlert");

    loginForm.addEventListener("submit", async function (e) {
      e.preventDefault();

      loginForm.classList.add("was-validated");

      if (!loginForm.checkValidity()) return;

      const email = loginForm.email.value.trim().toLowerCase();
      const password = loginForm.password.value;

      try {
        const result = await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

        const user = result.user;
        const name = user.displayName || user.email;

        saveSession(user, name);
        redirectAfterLogin();

      } catch (error) {
        showError(alertBox, error);
      }
    });
  }

  // ===== GOOGLE LOGIN =====
  const googleBtn = document.getElementById("googleBtn");

  if (googleBtn) {
    googleBtn.addEventListener("click", async function () {
      const alertBox = document.getElementById("loginAlert");

      try {
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(auth, provider);

        const user = result.user;
        const name = user.displayName || user.email;

        await saveUserProfile(user, name);

        saveSession(user, name);
        redirectAfterLogin();

      } catch (error) {
        showError(alertBox, error);
      }
    });
  }

});