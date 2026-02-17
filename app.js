/* FIREBASE CONFIG (YOURS ALREADY) */
const firebaseConfig = {
  apiKey: "AIzaSyAXemd48bsRsdFmU63ysr5KKrZwjWVrfco",
  authDomain: "trivedi-s-hq.firebaseapp.com",
  projectId: "trivedi-s-hq",
  storageBucket: "trivedi-s-hq.firebasestorage.app",
  messagingSenderId: "642486656798",
  appId: "1:642486656798:web:2ba3fc94aaeca04a91f30f",
  measurementId: "G-MDLQ7K0G8Q",
  databaseURL: "https://trivedi-s-hq-default-rtdb.asia-southeast1.firebasedatabase.app/"
};

/* INIT */
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.database();

/* LOGIN */
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const errorBox = document.getElementById("error");

  auth.signInWithEmailAndPassword(email, password)
    .then(() => {
      showDashboard();
    })
    .catch(err => {
      errorBox.innerText = err.message;
    });
}

/* LOGOUT */
function logout() {
  auth.signOut().then(() => {
    document.getElementById("dashboard").classList.add("hidden");
    document.getElementById("loginBox").classList.remove("hidden");
  });
}

/* SHOW DASHBOARD */
function showDashboard() {
  document.getElementById("loginBox").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");

  loadMessages();
}

/* AUTO LOGIN IF ALREADY LOGGED */
auth.onAuthStateChanged(user => {
  if (user) {
    showDashboard();
  }
});

/* ===== FAMILY CHAT SYSTEM ===== */

/* SEND MESSAGE */
function sendMessage() {
  const msg = document.getElementById("msgInput").value;
  if (msg.trim() === "") return;

  db.ref("familyChat").push({
    text: msg,
    user: auth.currentUser.email,
    time: Date.now()
  });

  document.getElementById("msgInput").value = "";
}

/* LOAD MESSAGES LIVE */
function loadMessages() {
  const box = document.getElementById("chatBox");

  db.ref("familyChat").on("value", snapshot => {
    box.innerHTML = "";

    snapshot.forEach(child => {
      const data = child.val();

      const div = document.createElement("div");
      div.style.marginBottom = "10px";
      div.innerHTML =
        "<b>" + data.user + ":</b> " +
        "<span style='color:#aaa'>" + data.text + "</span>";

      box.appendChild(div);
    });

    box.scrollTop = box.scrollHeight;
  });
}
