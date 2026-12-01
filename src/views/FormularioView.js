/**
 * VIEW: Responsável pela manipulação do DOM e estados visuais do formulário
 * de contato e comentários.
 */
export class FormularioView {
  constructor() {
    this.formulario = document.getElementById("form-contato");
    this.campos = {
      nome: document.getElementById("contato-nome"),
      email: document.getElementById("contato-email"),
      mensagem: document.getElementById("contato-mensagem"),
    };
    this.erros = {
      nome: document.getElementById("erro-nome"),
      email: document.getElementById("erro-email"),
      mensagem: document.getElementById("erro-mensagem"),
    };
    this.botaoEnviar = document.getElementById("btn-enviar-contato");
    this.textoBotao = this.botaoEnviar
      ? this.botaoEnviar.querySelector(".btn-texto")
      : null;
    this.textoOriginalBotao = this.textoBotao
      ? this.textoBotao.textContent
      : "Enviar Mensagem";
    this.containerFeedback = document.getElementById("feedback-contato");
  }

  /**
   * Indica se o formulário existe na página atual.
   * @returns {boolean}
   */
  existe() {
    return Boolean(this.formulario);
  }

  /**
   * Retorna o endpoint configurado no atributo action do formulário.
   * @returns {string}
   */
  obterEndpoint() {
    return this.formulario ? this.formulario.getAttribute("action") || "" : "";
  }

  /**
   * Lê os valores atuais dos campos do formulário.
   * @returns {{ nome: string, email: string, mensagem: string }}
   */
  obterDados() {
    return {
      nome: this.campos.nome ? this.campos.nome.value : "",
      email: this.campos.email ? this.campos.email.value : "",
      mensagem: this.campos.mensagem ? this.campos.mensagem.value : "",
    };
  }

  /**
   * Cria um objeto FormData com os valores normalizados (sem espaços extras).
   * @returns {FormData}
   */
  criarFormData() {
    const formData = new FormData(this.formulario);
    const dados = this.obterDados();
    formData.set("nome", dados.nome.trim());
    formData.set("email", dados.email.trim());
    formData.set("mensagem", dados.mensagem.trim());
    return formData;
  }

  /**
   * Atualiza o estado de erro visual de um campo específico.
   * @param {"nome"|"email"|"mensagem"} nomeCampo
   * @param {string} mensagemErro
   */
  atualizarErroCampo(nomeCampo, mensagemErro) {
    const input = this.campos[nomeCampo];
    const elementoErro = this.erros[nomeCampo];
    const possuiErro = Boolean(mensagemErro);

    if (input) {
      input.classList.toggle("campo-invalido", possuiErro);
      input.setAttribute("aria-invalid", possuiErro ? "true" : "false");
    }

    if (elementoErro) {
      elementoErro.textContent = mensagemErro || "";
      elementoErro.classList.toggle("visivel", possuiErro);
    }
  }

  /**
   * Exibe os erros de validação de todos os campos e foca o primeiro inválido.
   * @param {{ nome: string, email: string, mensagem: string }} mapaErros
   */
  exibirErros(mapaErros) {
    let primeiroCampoInvalido = null;

    Object.entries(mapaErros).forEach(([nomeCampo, mensagemErro]) => {
      this.atualizarErroCampo(nomeCampo, mensagemErro);
      if (mensagemErro && !primeiroCampoInvalido && this.campos[nomeCampo]) {
        primeiroCampoInvalido = this.campos[nomeCampo];
      }
    });

    if (primeiroCampoInvalido) {
      primeiroCampoInvalido.focus();
    }
  }

  /**
   * Remove todos os indicadores visuais de erro nos campos.
   */
  limparErros() {
    Object.keys(this.campos).forEach((nomeCampo) => {
      this.atualizarErroCampo(nomeCampo, "");
    });
  }

  /**
   * Alterna o botão de envio entre o estado padrão e o estado de carregamento.
   * @param {boolean} carregando
   */
  definirCarregando(carregando) {
    if (!this.botaoEnviar) return;

    this.botaoEnviar.disabled = carregando;
    this.botaoEnviar.classList.toggle("carregando", carregando);
    this.botaoEnviar.setAttribute("aria-busy", carregando ? "true" : "false");

    if (this.textoBotao) {
      this.textoBotao.textContent = carregando
        ? "Enviando..."
        : this.textoOriginalBotao;
    } else {
      this.botaoEnviar.textContent = carregando
        ? "Enviando..."
        : this.textoOriginalBotao;
    }
  }

  /**
   * Exibe o feedback geral de envio (sucesso ou erro).
   * @param {"sucesso"|"erro"} tipo
   * @param {string} mensagem
   */
  exibirFeedback(tipo, mensagem) {
    if (!this.containerFeedback) return;

    this.containerFeedback.classList.remove("feedback-sucesso", "feedback-erro");
    this.containerFeedback.classList.add(
      tipo === "sucesso" ? "feedback-sucesso" : "feedback-erro"
    );
    this.containerFeedback.setAttribute(
      "role",
      tipo === "sucesso" ? "status" : "alert"
    );
    this.containerFeedback.textContent = mensagem;
    this.containerFeedback.hidden = false;
  }

  /**
   * Oculta a caixa de feedback geral.
   */
  ocultarFeedback() {
    if (!this.containerFeedback) return;

    this.containerFeedback.hidden = true;
    this.containerFeedback.textContent = "";
    this.containerFeedback.classList.remove("feedback-sucesso", "feedback-erro");
  }

  /**
   * Limpa todos os valores e estados de validação do formulário.
   */
  resetar() {
    if (this.formulario) {
      this.formulario.reset();
    }
    this.limparErros();
  }
}
