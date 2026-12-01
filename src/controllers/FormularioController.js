/**
 * CONTROLLER: Coordena os eventos do formulário, aciona a validação no Model,
 * realiza o envio assíncrono via fetch e atualiza a View.
 */
export class FormularioController {
  constructor(model, view) {
    this.model = model;
    this.view = view;
    this.enviando = false;
  }

  inicializar() {
    if (!this.view.existe()) return;
    this._registrarEventos();
  }

  _registrarEventos() {
    this.view.formulario.addEventListener("submit", (event) => {
      this._lidarComEnvio(event);
    });

    // Limpa o erro do campo assim que o usuário corrigir o valor digitado
    Object.entries(this.view.campos).forEach(([nomeCampo, input]) => {
      if (!input) return;

      input.addEventListener("input", () => {
        if (input.classList.contains("campo-invalido")) {
          const erro = this.model.validarCampo(nomeCampo, input.value);
          this.view.atualizarErroCampo(nomeCampo, erro);
        }
      });

      input.addEventListener("blur", () => {
        if (input.value.trim().length > 0 || input.classList.contains("campo-invalido")) {
          const erro = this.model.validarCampo(nomeCampo, input.value);
          this.view.atualizarErroCampo(nomeCampo, erro);
        }
      });
    });
  }

  async _lidarComEnvio(event) {
    event.preventDefault();

    if (this.enviando) return;

    this.view.ocultarFeedback();

    const dados = this.view.obterDados();
    const { valido, erros } = this.model.validarTodos(dados);

    this.view.exibirErros(erros);

    if (!valido) {
      return;
    }

    this.enviando = true;
    this.view.definirCarregando(true);

    try {
      const endpoint = this.view.obterEndpoint();
      const formData = this.view.criarFormData();
      const resultado = await this.model.enviar(endpoint, formData);

      if (resultado.sucesso) {
        this.view.resetar();
        this.view.exibirFeedback("sucesso", resultado.mensagem);
      } else {
        this.view.exibirFeedback("erro", resultado.mensagem);
      }
    } catch {
      this.view.exibirFeedback(
        "erro",
        "Ocorreu um erro inesperado ao processar seu envio. Tente novamente."
      );
    } finally {
      this.enviando = false;
      this.view.definirCarregando(false);
    }
  }
}
