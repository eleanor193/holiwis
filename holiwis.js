// Base start
const base = "Holi";

// Holiwis rule :D
const syllables = ["s", "ss", "ri", "ribi", "wi", "wiri", "wibiri", "gübiri", "güribi", "güriwi", "güwiri"];

function generateHoliwisWord() {
    let word = base;
    const numSyllables = Math.floor(Math.random() * 20) + 1; 
    for (let i = 0; i < numSyllables; i++) {
        word += syllables[Math.floor(Math.random() * syllables.length)];
    }
    return word;
}

// Button
document.getElementById("generate-btn").addEventListener("click", () => {
    const word = generateHoliwisWord();
    document.getElementById("word-display").textContent = word;
});

// Floating Cinnamorolls :D
const cinnamorollImages = [
    "images/cinnamoroll.png",
    "images/cinnamoroll_1.png",
    "images/cinnamoroll_2.png",
    "images/cinnamoroll_3.png",
    "images/cinnamoroll_4.png"
];

// Spawn one Cinnamoroll
function spawnCinnamoroll() {
    const cinnamoroll = document.createElement("img");
    cinnamoroll.src = cinnamorollImages[Math.floor(Math.random() * cinnamorollImages.length)];
    cinnamoroll.className = "cinnamoroll";

    // Random horizontal position
    cinnamoroll.style.left = Math.random() * window.innerWidth + "px";
    //Random size
    cinnamoroll.style.width = (80 + Math.random() * 40) + "px";

    document.body.appendChild(cinnamoroll);

    // Remove after 10s
    setTimeout(() => cinnamoroll.remove(), 10000);
}

// Spawn a new one every 2 seconds
setInterval(spawnCinnamoroll, 2000);
