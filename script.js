const notes = [
  ["G4", .22], ["G4", .22], ["A4", .44], ["G4", .44], ["C5", .44], ["B4", .8],
  ["G4", .22], ["G4", .22], ["A4", .44], ["G4", .44], ["D5", .44], ["C5", .8],
  ["G4", .22], ["G4", .22], ["G5", .44], ["E5", .44], ["C5", .44], ["B4", .44], ["A4", .8],
  ["F5", .22], ["F5", .22], ["E5", .44], ["C5", .44], ["D5", .44], ["C5", 1]
];

const frequencies = {
  G4: 392, A4: 440, B4: 493.88, C5: 523.25,
  D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99
};

const page = document.querySelector("#birthdayPage");
const cover = document.querySelector("#cover");
const celebration = document.querySelector("#celebration");
const openButton = document.querySelector("#openButton");
const soundButton = document.querySelector("#soundButton");
const soundIcon = document.querySelector(".sound-icon");
const soundLabel = document.querySelector(".sound-label");

let audioContext = null;
let loopTimer = null;
let muted = false;

function stopMelody() {
  if (loopTimer) window.clearTimeout(loopTimer);
  loopTimer = null;
  if (audioContext) audioContext.close();
  audioContext = null;
}

function playMelody() {
  stopMelody();
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  audioContext = new AudioContextClass();
  let cursor = audioContext.currentTime + .08;

  notes.forEach(([note, duration]) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequencies[note];
    gain.gain.setValueAtTime(0, cursor);
    gain.gain.linearRampToValueAtTime(.15, cursor + .025);
    gain.gain.exponentialRampToValueAtTime(.001, cursor + duration * .86);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start(cursor);
    oscillator.stop(cursor + duration);
    cursor += duration;
  });

  const loopAfter = Math.max(1000, (cursor - audioContext.currentTime + 1.1) * 1000);
  loopTimer = window.setTimeout(playMelody, loopAfter);
}

function updateSoundButton() {
  soundIcon.textContent = muted ? "♫" : "♬";
  soundLabel.textContent = muted ? "播放音乐" : "音乐播放中";
  soundButton.setAttribute("aria-label", muted ? "播放音乐" : "暂停音乐");
}

openButton.addEventListener("click", () => {
  page.classList.add("is-open");
  cover.classList.add("hidden");
  celebration.classList.remove("hidden");
  muted = false;
  updateSoundButton();
  playMelody();
});

soundButton.addEventListener("click", () => {
  muted ? playMelody() : stopMelody();
  muted = !muted;
  updateSoundButton();
});

const petals = document.querySelector("#petals");
for (let i = 0; i < 18; i += 1) {
  const petal = document.createElement("i");
  petal.style.setProperty("--i", i);
  petal.style.setProperty("--left", `${(i * 37 + 7) % 96}%`);
  petals.appendChild(petal);
}

window.addEventListener("pagehide", stopMelody);
