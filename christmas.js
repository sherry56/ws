const snow = document.querySelector('.snow');
const lights = document.querySelector('.lights');
const portrait = matchMedia('(max-aspect-ratio: 21/20)');
const phone = matchMedia('(max-aspect-ratio: 3/5)');

function decorate() {
  // Light positions as percentages of each illustration.
  const bulbs = portrait.matches
    ? [[49, 43.3], [44, 45.3], [50, 51.3], [54.5, 50], [62.2, 55.2],
       [42, 56.9], [50, 58.3], [55.5, 57.1], [35, 65], [45, 64],
       [52, 66], [60, 63], [32.5, 72.3], [40, 70.2], [49, 72.3], [59, 71.5]]
    : [[70, 19.4], [76.3, 18.8], [65, 24.3], [69.2, 31.4], [78.5, 23],
       [81.3, 32.2], [59.7, 37.8], [65.9, 40.8], [76.4, 44.4], [82.4, 35.2],
       [56.3, 59.2], [61.3, 56.8], [68.4, 58], [74.8, 62], [83.3, 55.4],
       [88.9, 62.8], [51.6, 74.7], [58.9, 70.9], [63.4, 65.3], [80.8, 69.8]];
  lights.replaceChildren();
  for (const [x, y] of bulbs) {
    const bulb = document.createElement('i');
    // The phone artwork is a tighter crop around the same tree.
    bulb.style.left = (phone.matches ? 50 + (x - 50) * 1.63 : x) + '%';
    bulb.style.top = (phone.matches ? y - 1 : y) + '%';
    bulb.style.animationDelay = -Math.random() * 6 + 's';
    lights.append(bulb);
  }
  const star = document.createElement('i');
  star.className = 'treetop';
  lights.append(star);
}

decorate();
portrait.addEventListener('change', decorate);
phone.addEventListener('change', decorate);
for (let i = 0; i < 85; i++) {
  const flake = document.createElement('i');
  const depth = Math.random() ** 2;
  flake.style.left = Math.random() * 100 + '%';
  flake.style.setProperty('--size', 1.3 + depth * 4 + 'px');
  flake.style.opacity = 0.3 + Math.random() * 0.55;
  flake.style.animationDuration = 9 + (1 - depth) * 14 + 's';
  flake.style.animationDelay = -Math.random() * 24 + 's';
  snow.append(flake);
}

// A quiet music-box waltz. Start sound only when the listener opts in.
const music = document.querySelector('#musicButton');
const AudioEngine = window.AudioContext || window.webkitAudioContext;
const bars = [
  [50, 57, 66, 76, 78, 81], [47, 54, 62, 85, 81, 78],
  [43, 50, 62, 83, 78, 74], [45, 52, 61, 76, 73, 69],
  [42, 49, 61, 81, 76, 78], [43, 50, 59, 74, 78, 83],
  [40, 47, 62, 79, 83, 88], [45, 52, 61, 85, 81, 76],
  [50, 57, 66, 78, 81, 86], [47, 54, 62, 90, 85, 81],
  [43, 50, 62, 86, 83, 79], [45, 52, 61, 85, 81, 76],
  [47, 54, 66, 83, 81, 78], [43, 50, 59, 74, 78, 83],
  [45, 52, 61, 81, 76, 73], [50, 57, 66, 74, 81, 86]
];
let context;
let loop;

function chime(note, start, level) {
  const voice = context.createOscillator();
  const volume = context.createGain();
  voice.frequency.value = 440 * 2 ** ((note - 69) / 12);
  volume.gain.setValueAtTime(0, start);
  volume.gain.linearRampToValueAtTime(level, start + 0.014);
  volume.gain.exponentialRampToValueAtTime(0.0001, start + 1.9);
  voice.connect(volume).connect(context.destination);
  voice.start(start);
  voice.stop(start + 2);
}

function play() {
  const start = context.currentTime + .04;
  const beat = .53;
  bars.forEach((bar, i) => {
    bar.forEach((note, j) => {
      const when = start + (i * 3 + j % 3) * beat;
      chime(note, when, j < 3 ? .065 : .045);
      if (j >= 3) chime(note + 12, when, .009);
    });
  });
  loop = setTimeout(play, 1000 * bars.length * 3 * beat);
}

function stop() {
  clearTimeout(loop);
  context?.close();
  context = null;
  music.setAttribute('aria-pressed', 'false');
  music.title = 'Play Christmas music';
}

music.hidden = !AudioEngine;
music.addEventListener('click', () => {
  if (context) return stop();
  context = new AudioEngine();
  context.resume().catch(stop);
  play();
  music.setAttribute('aria-pressed', 'true');
  music.title = 'Stop Christmas music';
});
window.addEventListener('pagehide', stop);
