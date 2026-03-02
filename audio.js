// 🎵 AUDIO CONTROL
const music = document.getElementById("bgMusic");

function toggleMusic() {
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}

// 🎤 TYPEWRITER LYRICS
const lines = [
  "Balam pichkari jo tune mujhe maari 🎶",
  "Toh seedhi saadhi chhori sharaabi ho gayi 💃",
  "Haa jeans pehn kar jo tune maara thumka 🌸",
  "Toh lattoo padosan ki bhabhi ho gayi 🌈"
];

let lineIndex = 0;
let charIndex = 0;
const speed = 80;
const lyricsEl = document.getElementById("lyrics");

function typeWriter() {
  if (charIndex < lines[lineIndex].length) {
    lyricsEl.textContent += lines[lineIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeWriter, speed);
  } else {
    setTimeout(() => {
      lyricsEl.textContent = "";
      charIndex = 0;
      lineIndex = (lineIndex + 1) % lines.length;
      typeWriter();
    }, 1500);
  }
}

typeWriter();