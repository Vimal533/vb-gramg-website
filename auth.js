

"use strict";

/* =====================================
   VB-G RAM G BY CHAUDHARY
   FIREBASE LOGIN SYSTEM
===================================== */

// Firebase जाँच
if (!firebase.apps.length) {
  console.error("Firebase initialize नहीं हुआ है।");
}

const auth = firebase.auth();

// मोबाइल नंबर को Firebase Email ID में बदलना
function mobileToEmail(mobile) {
  const number = mobile.replace(/\D/g, "");

  if (!/^[6-9]\d{9}$/.test(number)) {
    throw new Error("कृपया सही 10 अंकों का मोबाइल नंबर लिखें।");
  }

  return "91" + number + "@login.vbgrambychaudhary.in";
}

// HTML Elements
const loginScreen = document.getElementById("loginScreen");
const appShell = document.getElementById("app-shell");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const authMessage = document.getElementById("authMessage");

const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");
const logoutBtn = document.getElementById("logoutBtn");

// Error messages
function getErrorMessage(error) {
  console.error("Firebase Error:", error.code, error.message);

  const messages = {
    "auth/email-already-in-use":
      "इस मोबाइल नंबर से Account पहले से बना हुआ है।",

    "auth/invalid-email":
      "मोबाइल नंबर से Login ID नहीं बन पाई।",

    "auth/weak-password":
      "पासवर्ड कमजोर है। कम से कम 6 अक्षर रखें।",

    "auth/operation-not-allowed":
      "Firebase में Email/Password Login चालू नहीं है।",

    "auth/invalid-api-key":
      "Firebase API Key गलत है।",

    "auth/api-key-not-valid":
      "Firebase API Key सही नहीं है।",

    "auth/network-request-failed":
      "इंटरनेट कनेक्शन जाँचें।",

    "auth/too-many-requests":
      "बहुत बार प्रयास हुआ है। कुछ देर बाद कोशिश करें।",

    "auth/invalid-credential":
      "मोबाइल नंबर या पासवर्ड गलत है।",

    "auth/user-not-found":
      "इस मोबाइल नंबर का Account नहीं मिला।",

    "auth/wrong-password":
      "पासवर्ड गलत है।"
  };

  return messages[error.code] ||
    "Firebase Error: " + (error.code || error.message || "Unknown Error");
}

// Message
function showMessage(message, success = false) {
  authMessage.textContent = message;
  authMessage.style.color = success ? "green" : "#b00020";
}

// Register Page
showRegister.addEventListener("click", function () {
  loginForm.style.display = "none";
  registerForm.style.display = "block";
  showRegister.style.display = "none";
  showMessage("");
});

// Login Page
showLogin.addEventListener("click", function () {
  registerForm.style.display = "none";
  loginForm.style.display = "block";
  showRegister.style.display = "block";
  showMessage("");
});

// =====================================
// CREATE NEW ACCOUNT
// =====================================

registerForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const name = document.getElementById("registerName").value.trim();
  const mobile = document.getElementById("registerMobile").value.trim();
  const password = document.getElementById("registerPassword").value;

  try {
    if (!name) {
      throw new Error("कृपया अपना नाम लिखें।");
    }

    const email = mobileToEmail(mobile);

    if (password.length < 6) {
      throw new Error("पासवर्ड कम से कम 6 अक्षर का होना चाहिए।");
    }

    showMessage("Account बनाया जा रहा है...", true);

    const result = await auth.createUserWithEmailAndPassword(
      email,
      password
    );

    await result.user.updateProfile({
      displayName: name
    });

    showMessage("आपका Account सफलतापूर्वक बन गया है!", true);

    registerForm.reset();

  } catch (error) {
    showMessage(getErrorMessage(error));
  }
});

// =====================================
// LOGIN
// =====================================

loginForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const mobile = document.getElementById("loginMobile").value.trim();
  const password = document.getElementById("loginPassword").value;

  try {
    const email = mobileToEmail(mobile);

    showMessage("Login हो रहा है...", true);

    await auth.signInWithEmailAndPassword(email, password);

    showMessage("Login सफल हुआ!", true);

  } catch (error) {
    showMessage(getErrorMessage(error));
  }
});

// =====================================
// CHECK LOGIN STATUS
// =====================================

auth.onAuthStateChanged(function (user) {
  if (user) {
    loginScreen.style.display = "none";
    appShell.style.display = "block";

    console.log("Logged in:", user.displayName);

  } else {
    appShell.style.display = "none";
    loginScreen.style.display = "block";
  }
});

// =====================================
// LOGOUT
// =====================================

logoutBtn.addEventListener("click", async function () {
  try {
    await auth.signOut();
    showMessage("आप Logout हो गए हैं।");

  } catch (error) {
    alert(getErrorMessage(error));
  }
});

