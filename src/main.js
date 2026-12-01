import { ProjetoModel } from "./models/ProjetoModel.js";
import { ProjetoView } from "./views/ProjetoView.js";
import { ProjetoController } from "./controllers/ProjetoController.js";
import { FormularioModel } from "./models/FormularioModel.js";
import { FormularioView } from "./views/FormularioView.js";
import { FormularioController } from "./controllers/FormularioController.js";
import { AvaliacaoModel } from "./models/AvaliacaoModel.js";
import { AvaliacaoView } from "./views/AvaliacaoView.js";
import { AvaliacaoController } from "./controllers/AvaliacaoController.js";

// Inicializa a arquitetura MVC assim que o DOM estiver pronto
document.addEventListener("DOMContentLoaded", () => {
  const app = new ProjetoController(new ProjetoModel(), new ProjetoView());
  app.inicializar();

  const formulario = new FormularioController(
    new FormularioModel(),
    new FormularioView()
  );
  formulario.inicializar();

  const avaliacao = new AvaliacaoController(
    new AvaliacaoModel(),
    new AvaliacaoView()
  );
  avaliacao.inicializar();
});
