  /* ===== ANIMAÇÃO DAS BARRAS DE PROGRESSO ===== */
    document.querySelectorAll('.barra').forEach(barra => {
      const porcentagem = barra.dataset.progresso;
      setTimeout(() => {
        barra.style.width = porcentagem + '%';
      }, 300);
    });

    /*===== FORMULÁRIO DE DOAÇÃO ===== */
    const formDoacao = document.getElementById('form-doacao');
    const msgSucesso = document.getElementById('mensagem-sucesso');

    formDoacao.addEventListener('submit', (e) => {
      e.preventDefault();

     /*===== MOSTRA MENSAGEM DE AGRADECIMENTO ===== */
      msgSucesso.style.display = 'block';
      msgSucesso.style.opacity = '1';

      /*===== LIMPA O FORMULÁRIO ===== */
      formDoacao.reset();

      /*===== ESCONDE A MENSAGEM APÓS 5 SEGUNDOS ===== */
      setTimeout(() => {
        msgSucesso.style.opacity = '0';
        setTimeout(() => msgSucesso.style.display = 'none', 500);
      }, 5000);
    });