const ipButton = document.getElementById("ip");
const originalIP = "mc.noovlandia.top";
const copiedText = "¡IP copiada!";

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
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }

  // Feedback visual
  ipButton.textContent = copiedText;
  ipButton.classList.add("copied");

  setTimeout(() => {
    ipButton.textContent = originalIP;
    ipButton.classList.remove("copied");
  }, 1400);
});
