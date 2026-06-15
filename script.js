// Your script here.
const msg = new SpeechSynthesisUtterance();

const text = document.querySelector('[name="text"]');
const voice = document.querySelector('[name="voice"]');
const rate = document.querySelector('[name="rate"]');
const pitch = document.querySelector('[name="pitch"]');

const speakBtn = document.getElementById("speak");
const stopBtn = document.getElementById("stop");

let voices = [];
speechSynthesis.addEventListener("voiceschanged", () => {
  voices = speechSynthesis.getVoices();

  voices.forEach(v => {
    const option = document.createElement("option");
    option.value = v.name;
    option.textContent = `${v.name} (${v.lang})`;

    voice.appendChild(option);
  });
});
speakBtn.addEventListener("click", () => {

  if(text.value === "") return;

  msg.text = text.value;

  msg.rate = rate.value;
  msg.pitch = pitch.value;

  const selectedVoice = voices.find(v =>
    v.name === voice.value
  );

  msg.voice = selectedVoice;

  speechSynthesis.speak(msg);
});
stopBtn.addEventListener("click", () => {
  speechSynthesis.cancel();
});