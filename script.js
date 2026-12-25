const ipButton = document.getElementById("ip");
const originalIP = "mc.noovlandia.top";
const copiedText = "¡IP copiada!";
const ipStatus = document.getElementById("ip-status");
let resetTimer;

ipButton.addEventListener("click", async () => {
  try {
    // Método moderno
    await navigator.clipboard.writeText(originalIP);
  } catch (err) {
    // Fallback para navegadores antiguos
    const textarea = document.createElement("textarea");
    textarea.value = originalIP;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    ipButton.focus();
    if (!ok) {
      showFeedback("Cópiala: " + originalIP, false);
      return;
    }
  }

  showFeedback(copiedText, true);
});

// Feedback visual y para lectores de pantalla
function showFeedback(message, copied) {
  clearTimeout(resetTimer);
  ipButton.textContent = message;
  ipStatus.textContent = message;
  ipButton.classList.toggle("copied", copied);

  resetTimer = setTimeout(() => {
    ipButton.textContent = originalIP;
    ipStatus.textContent = "";
    ipButton.classList.remove("copied");
  }, copied ? 1400 : 4000);
}

// El vídeo solo se descarga si no hay ahorro de datos ni reducción de movimiento
const video = document.getElementById("bg-video");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const saveData = navigator.connection && navigator.connection.saveData;

function updateVideo() {
  if (reduceMotion.matches || saveData) {
    video.pause();
    return;
  }
  const source = video.querySelector("source");
  if (!source.src) {
    source.src = source.dataset.src;
    video.load();
  }
  video.play().catch(() => {}); // si el navegador lo bloquea, queda el poster
}

reduceMotion.addEventListener?.("change", updateVideo);
updateVideo();
