
   const formProjeto = document.getElementById('form-projeto');
    const listaProjetos = document.getElementById('listaProjetos');
    const msgProjeto = document.getElementById('msgProjeto');
    const numProjetos = document.getElementById('numProjetos');

    formProjeto.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome = document.getElementById('nomeProjeto').value;
      const categoria = document.getElementById('categoriaProjeto').value;

      // adiciona projeto à lista
      const li = document.createElement('li');
      li.innerHTML = `<strong>${nome}</strong> — Categoria: ${categoria.charAt(0).toUpperCase() + categoria.slice(1)}`;
      listaProjetos.appendChild(li);

      // atualiza contagem
      numProjetos.textContent = parseInt(numProjetos.textContent) + 1;

      // limpa e mostra mensagem
      formProjeto.reset();
      msgProjeto.style.display = 'block';
      msgProjeto.style.opacity = '1';

      setTimeout(() => {
        msgProjeto.style.opacity = '0';
        setTimeout(() => msgProjeto.style.display = 'none', 500);
      }, 3000);
    });
