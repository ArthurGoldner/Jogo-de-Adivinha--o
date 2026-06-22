// Gera número aleatório entre 1 e 100
let numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Configurações do jogo
const maxTentativas = 10;
let tentativasRestantes = maxTentativas;
let jogoFinalizado = false;

// Elementos da página
const inputPalpite = document.getElementById("palpite");
const btnChutar = document.getElementById("btnChutar");
const mensagem = document.getElementById("mensagem");
const tentativas = document.getElementById("tentativas");
const btnReiniciar = document.getElementById("btnReiniciar");

function reiniciarJogo() {
  numeroSecreto = Math.floor(Math.random() * 100) + 1;

  tentativasRestantes = maxTentativas;
  jogoFinalizado = false;

  mensagem.textContent = "Novo jogo iniciado!";
  tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

  inputPalpite.value = "";
  inputPalpite.focus();

  btnChutar.disabled = false;
  btnReiniciar.style.display = "none";

  console.log("Novo número secreto:", numeroSecreto);
}

btnChutar.addEventListener("click", function () {
  if (jogoFinalizado) {
    return;
  }

  const palpite = parseInt(inputPalpite.value);

  // Validação
  if (isNaN(palpite) || palpite < 1 || palpite > 100) {
    mensagem.textContent = "Digite um número válido entre 1 e 100.";
    return;
  }

  tentativasRestantes--;

  if (palpite === numeroSecreto) {
    mensagem.textContent = "🎉 Você acertou!";
    jogoFinalizado = true;
    btnChutar.disabled = true;
    btnReiniciar.style.display = "inline-block";
  } else if (palpite < numeroSecreto) {
    mensagem.textContent = "O número secreto é maior.";
  } else {
    mensagem.textContent = "O número secreto é menor.";
  }

  tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

  if (tentativasRestantes === 0 && !jogoFinalizado) {
    mensagem.textContent = `❌ Você perdeu! O número secreto era ${numeroSecreto}.`;

    jogoFinalizado = true;
    btnChutar.disabled = true;
    btnReiniciar.style.display = "inline-block";
  }

  inputPalpite.value = "";
  inputPalpite.focus();
});

btnReiniciar.addEventListener("click", reiniciarJogo);
