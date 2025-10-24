# 💻 Conecta ONG — Scripts e Funcionalidades em JavaScript

## 🧾 Sobre o Projeto
Esta parte do projeto **Conecta ONG** tem como foco os **recursos interativos e funcionais desenvolvidos em JavaScript**.  
O objetivo é tornar o site dinâmico, acessível e mais intuitivo para os usuários — tanto visitantes quanto administradores.

O código foi escrito com **JavaScript puro**, priorizando clareza, acessibilidade e boas práticas de usabilidade, sem depender de frameworks externos.

---

## 📁 Estrutura do JavaScript

```
ATIVIDADE-PRATICA-3/
├── js/
│   ├── acessibilidade.js # Funcionalidades principais (Aumento de fonte e Conntraste Alto)
│   ├── doacoes.js        # Simulação de doação e animação das barras de progresso
│   ├── painel.js         # Controle do painel administrativo e simulação de postagem de projetos e contagem
│   └── menu.js           # Funcionalidade básica do menu (abre e fecha)
```

---

---

## ⚙️ Funcionalidades Implementadas

### 🌓 Acessibilidade
- **Ativar/desativar alto contraste**:
  Adiciona uma classe `.alto-contraste` ao `<body>` para trocar o esquema de cores.  
  Isso melhora a legibilidade para pessoas com baixa visão.

- **Aumentar/diminuir fonte**:
  O botão `A+` aumenta dinamicamente o tamanho da fonte sem distorcer o layout.  

- **Aria e estados ativos**:
  Os botões atualizam o atributo `aria-pressed` para garantir compatibilidade com leitores de tela.

### 📊 Painel Administrativo e Métricas

*Exibe informações de desempenho como:*

- Número de voluntários ativos;

- Projetos cadastrados;

- Engajamento da galeria;

**Permite acompanhar estatísticas básicas em tempo real.**

### 💰 Sistema de Doações

**Validação do formulário de doações**:

- Garante que todos os campos obrigatórios sejam preenchidos antes do envio (nome, e-mail, valor e método de pagamento).
- Utiliza mensagens claras e acessíveis com aria-live="polite" para retorno visual e auditivo.

**Seleção de valor personalizada**:
- Permite que o usuário escolha entre valores fixos (R$ 10, R$ 50, R$ 100) ou digite um valor livre.

**Feedback ao usuário**:
- Após o envio, o sistema mostra uma mensagem amigável confirmando o recebimento da doação.


### 💡 Próximos Passos

- Implementar integração com APIs reais (cadastro e login).

- Adicionar animações leves com CSS e JS.

- Melhorar o painel com gráficos dinâmicos.
- Melhorar a acessibilidade.