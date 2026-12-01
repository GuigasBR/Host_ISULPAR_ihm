/**
 * CONTROLLER: Coordena os cliques na avaliação rápida do rodapé entre
 * AvaliacaoModel e AvaliacaoView.
 */
export class AvaliacaoController {
  constructor(model, view) {
    this.model = model;
    this.view = view;
  }

  inicializar() {
    if (!this.view.existe()) return;

    const avaliacaoSalva = this.model.obterAvaliacaoSalva();
    if (avaliacaoSalva) {
      this.view.atualizarSelecao(
        avaliacaoSalva,
        this.model.obterMensagem(avaliacaoSalva)
      );
    }

    this._registrarEventos();
  }

  _registrarEventos() {
    this.view.botoes.forEach((botao) => {
      botao.addEventListener("click", () => {
        const escolha = botao.dataset.avaliacao;
        const mensagem = this.model.salvarAvaliacao(escolha);
        if (mensagem) {
          this.view.atualizarSelecao(escolha, mensagem);
        }
      });
    });

    if (this.view.linkFeedback) {
      this.view.linkFeedback.addEventListener("click", (event) => {
        if (this.view.campoMensagem) {
          event.preventDefault();
          this.view.focarFormularioFeedback();
        }
      });
    }
  }
}
