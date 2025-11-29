const firebaseConfig = {
  apiKey: "AIzaSyAgvjUiKYmDPko0AktXPYmwKb4PY8dEbiE",
  authDomain: "fir-lesson-1-25468.firebaseapp.com",
  databaseURL: "https://fir-lesson-1-25468-default-rtdb.firebaseio.com",
  projectId: "fir-lesson-1-25468",
  storageBucket: "fir-lesson-1-25468.firebasestorage.app",
  messagingSenderId: "825297259428",
  appId: "1:825297259428:web:138e39bcfd087860c4cf31",
  measurementId: "G-W3TJVNTYNP"
};
// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

function sendMessage() {
    const name = document.getElementById('name').value;
    const message = document.getElementById('message').value;
    if (name && message) {
        db.collection("messages").add({
            name: name,
            message: message,
            timestamp: firebase.firestore.FieldValue.serverTimestamp()
        });
        document.getElementById('name').value = '';
        document.getElementById('message').value = '';
    }
}
// Real-time listener
db.collection("messages")
    .orderBy("timestamp", "desc")
    .onSnapshot(snapshot => {
        const messagesList = document.getElementById("messages");
        messagesList.innerHTML = '';
        snapshot.forEach(doc => {
            const data = doc.data();
            const li = document.createElement("li");
            li.textContent = `${data.name}: ${data.message}`;
            messagesList.appendChild(li);
        });
    });