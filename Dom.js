// Object med vores lyde, koblet op på filerne fra mappen "Sounds"
var sounds = {
  q: { file: "sounds/lydQ.mp3", box: "pink" },
  w: { file: "sounds/lydW.mp3", box: "blue" },
  e: { file: "sounds/lydE.mp3", box: "yellow" },
  a: { file: "sounds/lydA.mp3", box: "green" },
  s: { file: "sounds/lydS.mp3", box: "purple" },
  d: { file: "sounds/lydD.mp3", box: "red" }
};

// Knapperne
let knapPlay = document.getElementById("play");
let KnapRecord = document.getElementById("record");
let afspiller = false;
let optager = false;
let optagelse = [];

// Tast trykkes ned: spil lyd, farv boks, P og R
document.body.addEventListener("keydown", function (event) {
  if (event.repeat) return;
  var key = event.key.toLowerCase();

  if (sounds[key]) {
    play(sounds[key].file);   // play fra API'et, så det bliver optaget
    document.getElementById(sounds[key].box)?.classList.add("trykket");
  }

  if (key === "p") togglePlay();
  if (key === "r") toggleRecord();
});

// Tast slippes 
document.body.addEventListener("keyup", function (event) {
  var key = event.key.toLowerCase();

  if (sounds[key]) {
    document.getElementById(sounds[key].box)?.classList.remove("trykket");
  }
});

function togglePlay() {
  // Stop optagelsen først, hvis vi stadig optager
  if (optager) {
    toggleRecord();
  }

  // Ingen optagelse? Så gør vi ingenting
  if (optagelse.length === 0) {
    console.log("Der er ingen optagelse at afspille");
    return;
  }

  // Undgå at starte afspilningen igen mens den kører
  if (afspiller) return;

  afspiller = true;
  playRecording(optagelse);

  // Skift knappens udseende
  knapPlay.textContent = "⏸";
  knapPlay.classList.add("playing");

  // Hvor lang er optagelsen? (tiden på den sidste lyd + lidt ekstra)
  var varighed = optagelse[optagelse.length - 1].time + 500;

  // Skift knappen tilbage, når optagelsen er færdig
  setTimeout(function () {
    afspiller = false;
    knapPlay.textContent = "▶";
    knapPlay.classList.remove("playing");
  }, varighed);
}

function toggleRecord() {
  optager = !optager;

  if (optager) {
    startRecording(); 
    console.log("Optagelse startet");          // start optagelse
    KnapRecord.textContent = "🔴";
    KnapRecord.classList.add("recording");
  } else {
    optagelse = stopRecording(); // stop og gem optagelsen
    console.log("Optagelse stoppet, antal lyde:", optagelse.length);
    KnapRecord.textContent = "Record";
    KnapRecord.classList.remove("recording");
  }
}

knapPlay.addEventListener("click", togglePlay);
KnapRecord.addEventListener("click", toggleRecord);