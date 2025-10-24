# 🎓 Conecta ONG — Estilos e Acessibilidade

## 🧾 Sobre o Projeto
Esta parte do projeto **Conecta ONG** é responsável pela **estilização (CSS)** e pela **acessibilidade das páginas** do site.  


## 🧱 Estrutura do CSS

```
ATIVIDADE-PRATICA-2/
├── css/
│   ├── style.css        # Estilos gerais e responsivos
│   ├── projetos.css     # Estilo da página projetos
│   ├── voluntariado.css # Estilo da página voluntariado
│   ├── doacoes.css      # Estilo da página doações
│   ├── painel.css       # Estilo da página meu painel
│   ├── galeria.css      # Estilo da página galeria
│   ├── login.css        # Estilo da página login
│   ├── cadastro.css     # Estilo da página cadastro
│   ├── acessibilidade.css # Alto contraste, aumento de fonte e foco visível
    └── README.md        # Este documento
```

---

## 🎨 Principais Recursos de Estilo
- Layout simples e limpo, com cores suaves (azul e branco);
- Tipografia padrão do sistema (Arial, Helvetica, Verdana);
- Botões com leve arredondamento e foco visível;
- Estrutura semântica mantida (uso correto de `<header>`, `<main>`, `<footer>`);
- Campos de formulário com espaçamento e foco acessível;
- Navegação adaptável com **menu responsivo** (toggle bar);
- Suporte para **lazy loading** em imagens e vídeos.



## ♿ Funcionalidades de Acessibilidade
- **Alto contraste:** o botão “🌓” ativa um modo com cores mais fortes e contraste alto;
- **Aumento de fonte:** o botão “A+” aumenta o tamanho da fonte sem quebrar o layout;
- **Links de pular conteúdo:** `<a href="#conteudo-principal">Pular para o conteúdo principal</a>`;
- **Aria-labels e roles:** melhoram a leitura por leitores de tela;
- **Validação visual:** todos os campos obrigatórios têm destaque com `:focus` e `required`.



## 📱 Responsividade
O site é **responsivo** e funciona bem em computadores, tablets e celulares.  


## 💡 Observações

As fontes usadas são padrões do sistema (Arial, Helvetica, Verdana) para **melhor legibilidade e acessibilidade**.

A estrutura foi planejada para crescer junto com o projeto — podendo receber novos estilos e animações no futuro.

Testado no W3C Validator e com ferramentas de acessibilidade como o WAVE.
