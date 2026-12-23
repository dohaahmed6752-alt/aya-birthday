const collagePhotos = [
  { src: "./images/1.jpeg", rot: -4 },
  { src: "./images/2.jpeg", rot: 3 },
  { src: "./images/3.jpeg", rot: -2 },
  { src: "./images/4.jpeg", rot: 4 },
  { src: "./images/5.jpeg", rot: -3 },
  { src: "./images/6.jpeg", rot: 2 },
  { src: "./images/7.jpeg", rot: -5 },
  { src: "./images/8.jpeg", rot: 3 },
  { src: "./images/9.jpeg", rot: -2 },
  { src: "./images/10.jpeg", rot: 4 },
  { src: "./images/11.jpeg", rot: -3 },
  { src: "./images/12.jpeg", rot: 2 },
  { src: "./images/13.jpeg", rot: -4 },
  { src: "./images/14.jpeg", rot: 3 },
  { src: "./images/15.jpeg", rot: -2 },
  { src: "./images/16.jpeg", rot: 4 },
  { src: "./images/17.jpeg", rot: -3 }
];

const collageGrid = document.getElementById("collageGrid");

if (collageGrid) {
  collagePhotos.forEach((photo, index) => {
    const card = document.createElement("figure");
    card.className = "polaroid";
    card.style.transform = `rotate(${photo.rot}deg)`;

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = `Memory ${index + 1}`;
    img.loading = "lazy";

    card.appendChild(img);
    collageGrid.appendChild(card);
  });
}

const VALID_PASSWORDS = ["27/12/2026", "27\\12\\2026"];

const openBtn = document.getElementById("openSurpriseBtn");
const surpriseContent = document.getElementById("surpriseContent");
const passwordInput = document.getElementById("secretPassword");
const passwordError = document.getElementById("passwordError");
const birthdayAudio = document.getElementById("birthdayAudio");
const toggleMusicBtn = document.getElementById("toggleMusicBtn");

function updateMusicButton() {
  if (!toggleMusicBtn || !birthdayAudio) return;
  toggleMusicBtn.textContent = birthdayAudio.paused ? "♫ Play Song" : "❚❚ Pause Song";
}

function unlockSurprise() {
  if (!passwordInput || !surpriseContent) return;

  const entered = passwordInput.value.trim();
  if (!VALID_PASSWORDS.includes(entered)) {
    if (passwordError) {
      passwordError.textContent = "Wrong password, try again ♡";
    }
    passwordInput.focus();
    return;
  }

  if (passwordError) passwordError.textContent = "";
  surpriseContent.classList.add("is-open");
  surpriseContent.scrollIntoView({ behavior: "smooth" });

  if (birthdayAudio) {
    birthdayAudio.play().then(updateMusicButton).catch(() => {
      updateMusicButton();
    });
  }
}

if (openBtn) {
  openBtn.addEventListener("click", unlockSurprise);
}

if (passwordInput) {
  passwordInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") unlockSurprise();
  });
}

if (toggleMusicBtn && birthdayAudio) {
  toggleMusicBtn.addEventListener("click", () => {
    if (birthdayAudio.paused) {
      birthdayAudio.play().then(updateMusicButton).catch(() => {});
    } else {
      birthdayAudio.pause();
      updateMusicButton();
    }
  });
}