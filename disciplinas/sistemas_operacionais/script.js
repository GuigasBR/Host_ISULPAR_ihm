(() => {
  const scrollBehavior = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  function voltarAoTopo() {
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const tabList = document.querySelector('.menu-abas[role="tablist"]');
    const botoes = tabList ? Array.from(tabList.querySelectorAll('[role="tab"]')) : [];
    const secoes = Array.from(document.querySelectorAll(".secao-aba"));
    const botoesTopo = document.querySelectorAll(".btn-topo");

    function abrirAba(idAba, { moverFoco = false, rolarTopo = true } = {}) {
      const secaoAlvo = document.getElementById(idAba);
      const botaoAlvo = botoes.find((btn) => btn.getAttribute("aria-controls") === idAba);
      if (!secaoAlvo || !botaoAlvo) return;

      secoes.forEach((secao) => {
        const ativa = secao === secaoAlvo;
        secao.classList.toggle("ativa", ativa);
        secao.hidden = !ativa;
      });

      botoes.forEach((btn) => {
        const ativo = btn === botaoAlvo;
        btn.classList.toggle("ativo", ativo);
        btn.setAttribute("aria-selected", String(ativo));
        btn.tabIndex = ativo ? 0 : -1;
      });

      if (moverFoco) {
        botaoAlvo.focus();
      }

      if (rolarTopo) {
        voltarAoTopo();
      }
    }

    // Garante consistência inicial do atributo hidden nas seções inativas
    secoes.forEach((secao) => {
      secao.hidden = !secao.classList.contains("ativa");
    });

    // Abre automaticamente a aba caso a URL tenha hash correspondente (ex.: #cases)
    const hashInicial = window.location.hash.replace("#", "");
    if (hashInicial && secoes.some((secao) => secao.id === hashInicial)) {
      abrirAba(hashInicial, { rolarTopo: false });
    }

    if (tabList) {
      tabList.addEventListener("click", (event) => {
        const botao = event.target.closest('[role="tab"]');
        if (!botao || !tabList.contains(botao)) return;

        const idAba = botao.getAttribute("aria-controls");
        if (idAba) {
          abrirAba(idAba);
        }
      });

      tabList.addEventListener("keydown", (event) => {
        const indiceAtual = botoes.indexOf(event.target);
        if (indiceAtual === -1) return;

        let proximoIndice = null;
        if (event.key === "ArrowRight") {
          proximoIndice = (indiceAtual + 1) % botoes.length;
        } else if (event.key === "ArrowLeft") {
          proximoIndice = (indiceAtual - 1 + botoes.length) % botoes.length;
        } else if (event.key === "Home") {
          proximoIndice = 0;
        } else if (event.key === "End") {
          proximoIndice = botoes.length - 1;
        } else {
          return;
        }

        event.preventDefault();
        const proximoId = botoes[proximoIndice].getAttribute("aria-controls");
        if (proximoId) {
          abrirAba(proximoId, { moverFoco: true });
        }
      });
    }

    botoesTopo.forEach((btn) => {
      btn.addEventListener("click", voltarAoTopo);
    });
  });
})();
