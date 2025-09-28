// --- LOGIN HANDLER ---
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      // Dummy authentication (replace with API call)
      if (username === "admin" && password === "123") {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
      } else {
        document.getElementById("loginMessage").textContent = "❌ Invalid credentials!";
      }
    });
  }

  // --- LIVE DETECTION HANDLER ---
  const video = document.getElementById("webcam");
  const detectionResult = document.getElementById("detectionResult");

  if (video) {
    startWebcam(video, detectionResult);
  }
});

function logout() {
  localStorage.removeItem("loggedIn");
}

// --- START WEBCAM ---
function startWebcam(videoElement, resultElement) {
  navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
      videoElement.srcObject = stream;
      // Simulate detection every 3 seconds
      setInterval(() => {
        detectSign(resultElement);
      }, 3000);
    })
    .catch(err => {
      resultElement.textContent = "❌ Webcam not accessible!";
    });
}

// --- SIMULATED DETECTION + TEXT-TO-SPEECH ---
function detectSign(resultElement) {
  // Simulate detected words (replace with API call to backend)
  const signs = ["Hello", "Yes", "No", "Thank You", "Goodbye"];
  const detected = signs[Math.floor(Math.random() * signs.length)];

  resultElement.textContent = `Detected: ${detected}`;
  speakWord(detected);
}

// --- TEXT TO SPEECH ---
function speakWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.rate = 1; // speed
  speechSynthesis.speak(utterance);
}
