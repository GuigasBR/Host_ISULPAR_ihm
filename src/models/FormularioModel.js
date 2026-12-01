/**
 * MODEL: Responsável pelas regras de validação dos campos e pelo envio
 * assíncrono (AJAX via fetch) dos dados do formulário para o endpoint estático.
 */
export class FormularioModel {
  constructor() {
    // Regex para validação de e-mail com domínio e extensão válidos
    this.regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  }

  /**
   * Valida um campo específico do formulário.
   * @param {"nome"|"email"|"mensagem"} campo
   * @param {string} valor
   * @returns {string} Mensagem de erro ou string vazia se válido.
   */
  validarCampo(campo, valor) {
    const texto = (valor ?? "").trim();

    if (campo === "nome") {
      if (!texto) {
        return "Por favor, informe seu nome completo.";
      }
      if (texto.length < 2) {
        return "O nome deve conter pelo menos 2 caracteres.";
      }
      return "";
    }

    if (campo === "email") {
      if (!texto) {
        return "Por favor, informe seu endereço de e-mail.";
      }
      if (!this.regexEmail.test(texto)) {
        return "Por favor, informe um e-mail válido (ex: nome@dominio.com).";
      }
      return "";
    }

    if (campo === "mensagem") {
      if (!texto) {
        return "Por favor, escreva seu comentário ou mensagem.";
      }
      return "";
    }

    return "";
  }

  /**
   * Valida todos os campos obrigatórios do formulário.
   * @param {{ nome: string, email: string, mensagem: string }} dados
   * @returns {{ valido: boolean, erros: { nome: string, email: string, mensagem: string } }}
   */
  validarTodos(dados) {
    const erros = {
      nome: this.validarCampo("nome", dados.nome),
      email: this.validarCampo("email", dados.email),
      mensagem: this.validarCampo("mensagem", dados.mensagem),
    };

    const valido = !erros.nome && !erros.email && !erros.mensagem;
    return { valido, erros };
  }

  /**
   * Envia os dados do formulário via fetch (POST) para o serviço configurado (ex: Formspree).
   * @param {string} urlEndpoint
   * @param {FormData} formData
   * @returns {Promise<{ sucesso: boolean, mensagem: string }>}
   */
  async enviar(urlEndpoint, formData) {
    if (!urlEndpoint || !urlEndpoint.trim()) {
      return {
        sucesso: false,
        mensagem:
          "Nenhum endpoint de envio foi configurado no atributo action do formulário.",
      };
    }

    const endpointPlaceholder = urlEndpoint.includes("SEU_FORM_ID");

    try {
      const resposta = await fetch(urlEndpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      let corpo = null;
      try {
        corpo = await resposta.json();
      } catch {
        corpo = null;
      }

      if (resposta.ok) {
        return {
          sucesso: true,
          mensagem:
            "Mensagem enviada com sucesso! Obrigado pelo seu contato e contribuição.",
        };
      }

      if (endpointPlaceholder) {
        return {
          sucesso: false,
          mensagem:
            "O formulário ainda está usando o ID de exemplo (SEU_FORM_ID). Substitua pelo seu ID do Formspree no arquivo index.html.",
        };
      }

      if (corpo && Array.isArray(corpo.errors) && corpo.errors.length > 0) {
        const detalhes = corpo.errors
          .map((item) => item.message)
          .filter(Boolean)
          .join(" ");
        return {
          sucesso: false,
          mensagem:
            detalhes ||
            "Não foi possível enviar sua mensagem. Verifique os dados informados.",
        };
      }

      if (corpo && typeof corpo.error === "string" && corpo.error.trim()) {
        return {
          sucesso: false,
          mensagem: corpo.error,
        };
      }

      return {
        sucesso: false,
        mensagem:
          "Ocorreu um erro ao enviar sua mensagem. Tente novamente em instantes.",
      };
    } catch {
      return {
        sucesso: false,
        mensagem:
          "Falha de conexão ao tentar enviar o formulário. Verifique sua internet e tente novamente.",
      };
    }
  }
}
