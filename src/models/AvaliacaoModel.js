/**
 * MODEL: Gerencia o armazenamento local e as mensagens de retorno da
 * avaliação rápida exibida no rodapé do portal.
 */
export class AvaliacaoModel {
  constructor() {
    this.chaveStorage = "isulpar_portal_avaliacao";
    this.mensagens = {
      gostei:
        "Obrigado pelo retorno! Ficamos felizes que você tenha gostado do portal.",
      melhorar:
        "Obrigado pela sinceridade! Se quiser, conte no formulário acima como podemos melhorar.",
    };
  }

  obterAvaliacaoSalva() {
    try {
      const valor = window.localStorage.getItem(this.chaveStorage);
      return valor && this.mensagens[valor] ? valor : null;
    } catch {
      return null;
    }
  }

  salvarAvaliacao(valor) {
    if (!this.mensagens[valor]) return null;

    try {
      window.localStorage.setItem(this.chaveStorage, valor);
    } catch {
      // Ignora indisponibilidade de storage (ex.: modo privado restritivo)
    }

    return this.mensagens[valor];
  }

  obterMensagem(valor) {
    return this.mensagens[valor] || "";
  }
}
