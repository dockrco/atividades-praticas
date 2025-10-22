# 🕊️ Conecta ONG — Plataforma Digital de Gestão e Impacto Social

## 📖 Descrição do Projeto  
O **Conecta ONG** é uma plataforma web acessível e responsiva desenvolvida para **Organizações Não Governamentais (ONGs)**, com o objetivo de **conectar voluntários, doadores e administradores   (de ONGs)** em um ambiente digital integrado.  

A aplicação foi estruturada com **HTML5 semântico**, **formulários interativos**, **recursos multimídia (fotos, vídeos e áudios)** e **métricas de impacto social**, garantindo **acessibilidade conforme as diretrizes da WCAG 2.1 AA**.  

O sistema permite:
- Gerenciamento de projetos sociais via painel administrativo.  
- Cadastro de usuários e administradores.  
- Exibição pública de galeria multimídia com métricas dinâmicas.  
- Recursos de acessibilidade como **modo alto contraste**, **aumento de fonte** e **navegação por teclado**.  

---

## 🧱 Estrutura do Projeto

```
conecta-ong/
├── assets/
│   ├── images/          # Imagens otimizadas (galeria, banner, cards)
│   ├── videos/          # Vídeos institucionais e de projetos
│   ├── audio/           # Depoimentos em áudio
├── css/
│   ├── style.css        # Estilos gerais e responsivos
│   ├── projetos.css     # Estilo da página projetos
│   ├── voluntarios.css  # Estilo da página voluntariado
│   ├── doacoes.css      # Estilo da página doações
│   ├── painel.css       # Estilo da página meu painel
│   ├── galeria.css      # Estilo da página galeria
│   ├── login.css        # Estilo da página login
│   ├── cadastro.css     # Estilo da página cadastro
│   └── acessibilidade.css # Alto contraste, aumento de fonte e foco visível
├── js/
│   ├── main.js          # Funcionalidades principais
│   ├── projetos.js      # Funcionalidade básica
│   ├── voluntariado.js  # Funcinalidade básica
│   ├── doacoes.js       # Simulação de doação e animação das barras de progresso
│   ├── painel.js         # Controle do painel administrativo e simulação de postagem de projetos e contagem
│   ├── galeria.js       # Funcionalidade básica
│   └── acessibilidade.js # Alternância de contraste e tamanho de fonte
│   
├── index.html           # Página inicial
├── sobre.html           # Sobre a ONG
├── projetos.html        # Projetos sociais
├── voluntariado.html    # Cadastro de voluntários
├── doacoes.html         # Página de doações
├── galeria.html         # Galeria multimídia pública
├── painel.html          # Painel administrativo
├── login.html           # Login acessível
├── cadastro.html        # Cadastro de usuário e administrador
└── README.md            # Este documento
```

---

## 🌐 Funcionalidades Principais

### 👩‍💼 Painel Administrativo
- Cadastro e gerenciamento de projetos.  
- Visualização de métricas (projetos ativos, voluntários e doações).  
- Feedback visual e mensagens de sucesso.  

### 🖼️ Galeria Multimídia
- Exibição de **fotos, vídeos e áudios** em **grade fixa**.  
- Lazy Loading em todas as mídias para otimizar o desempenho.  
- Descrições textuais e `alt` detalhados para leitores de tela.  

### 🧩 Formulários Interativos
- Formulários com validação HTML5 e agrupamento semântico (`fieldset`, `legend`).  
- Máscaras de CPF, telefone e CEP (simuladas).  
- Campos específicos para voluntariado, doações e contato.  
- Uso de `aria-label`, `aria-describedby` e `role` para acessibilidade.  

---

## ♿ Acessibilidade (WCAG 2.1 AA)

O Conecta ONG segue as boas práticas e recomendações de acessibilidade digital, garantindo inclusão para todos os usuários.  

### Implementações:
- **Modo alto contraste**: CSS dedicado (`acessibilidade.css`) para leitura aprimorada.  
- **Aumento e redução de fonte**: Controle interativo de tamanho de texto.  
- **Foco visível**: Destaque automático para navegação por teclado.  
- **Textos alternativos (`alt`)** em todas as imagens e ícones.  
- **Estrutura semântica HTML5** e uso de `role` e `aria-label`.  
- **Leitura por leitores de tela** garantida em formulários e botões.  
- **Skip Link** (“Ir para o conteúdo principal”) implementado no topo das páginas.  

## ⚙️ Tecnologias Utilizadas
- **HTML5 Semântico**  
- **CSS3 (apenas para a semântica do código nesta fase)**   
- **Lazy Loading** nativo (`loading="lazy"`)  
- **Padrões WCAG 2.1 AA de Acessibilidade Web** 
- **Javascript (apenas para o uso da acessibilidade)** 

---

## 📊 Métricas e Visualizações

As páginas de **painel administrativo** e **galeria pública** exibem métricas como:
- Número de projetos ativos.  
- Voluntários cadastrados.  
- Total de doações recebidas.  
- Estatísticas de engajamento da galeria (visualizações e interações).  

Essas métricas são apresentadas de forma semântica, com texto alternativo e contraste adequado, garantindo leitura por leitores de tela.  

---

## 🧩 Lazy Loading

Implementado em todas as imagens, vídeos e áudios para otimização de performance.  


## ✅ Validação e Boas Práticas
- Código validado com **W3C Validator**.  
- **HTML5 semântico** e compatível com SEO.  
- **Desempenho otimizado** com Lazy Loading e CSS modular.  
- **Acessibilidade testada** com Lighthouse e WAVE.  
- **Compatível com dispositivos móveis** (design responsivo).  

---

## 👥 Perfis de Usuário

| Perfil | Permissões |
|--------|-------------|
| **Administrador** | Gerencia projetos, voluntários e doações; acessa painel e métricas. |
| **Voluntário** | Realiza cadastro, participa de projetos e visualiza informações. |
| **Usuário comum** | Acompanha projetos, faz doações e explora a galeria multimídia. |

---

## 👨‍💻 Autor
**Desenvolvido por:**  
🧠 *Projeto Conecta ONG* — uma iniciativa acadêmica de desenvolvimento front-end com propósito social.  

💻 Tecnologias aplicadas: HTML5, CSS3, JavaScript.  
📅 Ano de desenvolvimento: **2025**.  
🎯 Foco: Acessibilidade, desempenho e impacto social digital.  

---

## 📜 Licença
**Este projeto é de uso educacional e social. Pode ser adaptado e reutilizado em outras iniciativas de impacto, desde que mantidos os créditos do projeto original. O projeto ainda está em fase de desenvolvimento e por enquanto é apenas de foco educacional.**
