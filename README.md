# Portal de Projetos Acadêmicos — ISULPAR (Arquitetura MVC)

Portal centralizador para apresentação dos projetos e bases de conhecimento das disciplinas de Sistemas de Informação da faculdade ISULPAR.

## 📁 Estrutura de Pastas (Padrão MVC)

- `index.html`: View principal do portal na raiz para indexação direta no Google e GitHub Pages.
- `css/estilos.css`: Folha de estilos unificada (sem CSS inline).
- `src/models/ProjetoModel.js`: **(Model)** Contém a lista das disciplinas, o estado (`publicado` ou `reservado`) e os links dos grupos.
- `src/views/ProjetoView.js`: **(View)** Responsável pela geração dinâmica dos cartões e atualização visual dos filtros.
- `src/controllers/ProjetoController.js`: **(Controller)** Liga o Model à View e gere os eventos de clique.
- `src/models/FormularioModel.js`: **(Model)** Valida os campos do formulário de contato/comentários e envia os dados via `fetch` (AJAX).
- `src/views/FormularioView.js`: **(View)** Gerencia erros inline, estado de carregamento do botão e mensagens de feedback (sucesso/erro).
- `src/controllers/FormularioController.js`: **(Controller)** Intercepta o envio do formulário e coordena Model e View.
- `src/models/AvaliacaoModel.js`, `src/views/AvaliacaoView.js`, `src/controllers/AvaliacaoController.js`: **(MVC)** Controlam a avaliação rápida do site no rodapé e o vínculo com o formulário de feedback.
- `imagens/qrcode-instagram-isulpar.svg`: QR Code vetorial apontando para o Instagram oficial da ISULPAR (`@isulparoficial`).
- `src/main.js`: Inicializador da aplicação.
- `disciplinas/disciplina-9.html`: Página completa da disciplina de Inteligência Artificial.
- `robots.txt` e `sitemap.xml`: Ficheiros de configuração para indexação no Google Search Console.

## 🚀 Como Executar Localmente

Como o projeto utiliza módulos nativos do JavaScript (`type="module"`), abra a pasta utilizando um servidor local (como a extensão **Live Server** do VS Code / Cursor ou `npx serve .`).

## 🔗 Como Adicionar o Link de um Grupo

Abra o ficheiro `src/models/ProjetoModel.js`, localize o `id` da disciplina correspondente e altere os campos `equipe`, `status` e `url`:

```javascript
{
  id: 1,
  nome: "Banco de Dados",
  equipe: "Nome dos Alunos do Grupo",
  status: "publicado",
  url: "https://link-do-grupo.github.io/"
}
```

## 📬 Como Configurar o Formulário de Contato (Formspree)

O formulário de contato e comentários em `index.html` utiliza envio assíncrono (`fetch`) compatível com GitHub Pages. Para ativar o recebimento das mensagens:

1. Crie uma conta gratuita em [Formspree](https://formspree.io/) e gere um novo formulário.
2. Copie o endpoint gerado (ex.: `https://formspree.io/f/abcd1234`).
3. Em `index.html`, substitua `SEU_FORM_ID` no atributo `action` do `<form id="form-contato">`:

```html
<form id="form-contato" class="formulario-contato" action="https://formspree.io/f/SEU_FORM_ID" method="POST" novalidate>
```
