 // BOTÕES DE ACESSIBILIDADE (A+ E CONTRASTE ALTO)
 
 const contrasteBtn = document.getElementById('contrasteBtn');
    const fonteBtn = document.getElementById('fonteBtn');

    contrasteBtn.addEventListener('click', () => {
      document.body.classList.toggle('alto-contraste');
      contrasteBtn.setAttribute('aria-pressed', document.body.classList.contains('alto-contraste'));
    });

    fonteBtn.addEventListener('click', () => {
      const tamanhoAtual = parseFloat(getComputedStyle(document.body).fontSize);
      document.body.style.fontSize = (tamanhoAtual >= 20 ? 16 : tamanhoAtual + 2) + 'px';
    });

       // Atualiza estado para leitores de tela
  this.setAttribute("aria-pressed", isAtivo);

  // Salva a preferência do usuário 
  localStorage.setItem("altoContraste", isAtivo);


// Mantém a preferência salva
if (localStorage.getItem("altoContraste") === "true") {
  document.body.classList.add("alto-contraste");
  document.getElementById("btnContraste").setAttribute("aria-pressed", "true");
}