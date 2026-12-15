
"use strict";

// Firebase Authentication
const auth = firebase.auth();

// मोबाइल नंबर को Firebase Login ID में बदलना
function mobileToEmail(mobile) {
  const number = mobile.replace(/\D/g, "");

  if (!/^[6-9]\d{9}$/.test(number)) {
    throw new Error("कृपया सही 10 अंकों का मोबाइल नंबर लिखें।");
  }

  return "91" + number + "@login.vbgrambychaudhary.in";
}

const loginScreen = document.getElementById("loginScreen");
const appShell = document.getElementById("app-shell");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const authMessage = document.getElementById("authMessage");

const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");
const logoutBtn = document.getElementById("logoutBtn");

// संदेश दिखाना
function showMessage(message, success = false) {
  authMessage.textContent = message;
  authMessage.style.color = success ? "green" : "#b00020";
}

// Login और Registration बदलना
showRegister.addEventListener("click", function () {
  loginForm.style.display = "none";
  registerForm.style.display = "block";
  showRegister.style.display = "none";
  showMessage("");
});

showLogin.addEventListener("click", function () {
  registerForm.style.display = "none";
  loginForm.style.display = "block";
  showRegister.style.display = "block";
  showMessage("");
});

// नया Account बनाना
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

    showMessage("Account सफलतापूर्वक बन गया!", true);

  } catch (error) {
    console.error(error);

    const messages = {
      "auth/email-already-in-use": "इस मोबाइल नंबर से Account पहले से बना हुआ है।",
      "auth/weak-password": "पासवर्ड और मजबूत रखें।",
      "auth/network-request-failed": "इंटरनेट कनेक्शन जाँचें।",
      "auth/operation-not-allowed": "Firebase में Email/Password Login चालू करें।"
    };

    showMessage(
      error.message && error.message.startsWith("कृपया")
        ? error.message
        : messages[error.code] || "Account नहीं बन पाया। कृपया दोबारा प्रयास करें।"
    );
  }
});

// Login करना
loginForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const mobile = document.getElementById("loginMobile").value.trim();
  const password = document.getElementById("loginPassword").value;

  try {
    const email = mobileToEmail(mobile);

    showMessage("Login हो रहा है...", true);

    await auth.signInWithEmailAndPassword(email, password);

  } catch (error) {
    console.error(error);

    const messages = {
      "auth/invalid-credential": "मोबाइल नंबर या पासवर्ड गलत है।",
      "auth/user-not-found": "इस मोबाइल नंबर का Account नहीं मिला।",
      "auth/wrong-password": "पासवर्ड गलत है।",
      "auth/too-many-requests": "बहुत बार प्रयास हुआ है। थोड़ी देर बाद कोशिश करें।",
      "auth/network-request-failed": "इंटरनेट कनेक्शन जाँचें।"
    };

    showMessage(
      error.message && error.message.startsWith("कृपया")
        ? error.message
        : messages[error.code] || "Login नहीं हो पाया। कृपया दोबारा प्रयास करें।"
    );
  }
});

// Login की स्थिति देखना
auth.onAuthStateChanged(function (user) {
  if (user) {
    loginScreen.style.display = "none";
    appShell.style.display = "block";
  } else {
    appShell.style.display = "none";
    loginScreen.style.display = "block";
  }
});

// Logout
logoutBtn.addEventListener("click", async function () {
  try {
    await auth.signOut();
  } catch (error) {
    alert("Logout नहीं हो पाया। दोबारा प्रयास करें।");
    console.error(error);
  }
});
