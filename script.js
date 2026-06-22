// Gera número aleatório entre 1 e 100
const numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Configurações do jogo
const maxTentativas = 10;
let tentativasRestantes = maxTentativas;
let jogoFinalizado = false;

// Elementos da página
const inputPalpite = document.getElementById("palpite");
const btnChutar = document.getElementById("btnChutar");
const mensagem = document.getElementById("mensagem");
const tentativas = document.getElementById("tentativas");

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
  }

  inputPalpite.value = "";
  inputPalpite.focus();
});
