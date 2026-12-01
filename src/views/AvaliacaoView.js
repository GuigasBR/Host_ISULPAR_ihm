/**
 * VIEW: Atualiza os botões, a resposta visual da avaliação rápida no rodapé
 * e integra o atalho para o formulário de feedback detalhado.
 */
export class AvaliacaoView {
  constructor() {
    this.botoes = document.querySelectorAll(".btn-avaliacao[data-avaliacao]");
    this.elementoResposta = document.getElementById("avaliacao-resposta");
    this.linkFeedback = document.getElementById("link-deixar-feedback");
    this.campoMensagem = document.getElementById("contato-mensagem");
    this.campoOcultoAvaliacao = document.getElementById("contato-avaliacao");
  }

  existe() {
    return this.botoes.length > 0;
  }

  atualizarSelecao(valorSelecionado, mensagem) {
    this.botoes.forEach((botao) => {
      const ativo = botao.dataset.avaliacao === valorSelecionado;
      botao.classList.toggle("selecionado", ativo);
      botao.setAttribute("aria-pressed", ativo ? "true" : "false");
    });

    if (this.campoOcultoAvaliacao) {
      this.campoOcultoAvaliacao.value = valorSelecionado || "";
    }

    if (this.elementoResposta && mensagem) {
      this.elementoResposta.textContent = mensagem;
      this.elementoResposta.hidden = false;
    }
  }

  focarFormularioFeedback() {
    if (!this.campoMensagem) return;
    this.campoMensagem.scrollIntoView({ behavior: "smooth", block: "center" });
    this.campoMensagem.focus({ preventScroll: true });
  }
}
