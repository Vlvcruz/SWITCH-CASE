function selecionarFilme() {
  let input = prompt("Digite o número do estilo de filme favorito (1-6):");
  let estilo;
  let container = document.getElementById("resFilme");

  switch (input) {
    case "1":
      estilo = "Ação";
      break;
    case "2":
      estilo = "Comédia";
      break;
    case "3":
      estilo = "Drama";
      break;
    case "4":
      estilo = "Terror";
      break;
    case "5":
      estilo = "Ficção Científica";
      break;
    case "6":
      estilo = "Romance";
      break;
    default:
      estilo = null;
  }

  if (estilo) {
    container.innerHTML =
      "Seu estilo de filme favorito é: <strong>" + estilo + "</strong>";
  } else {
    container.innerHTML =
      "<span style='color: red;'>Erro: Opção inválida! Digite de 1 a 6.</span>";
  }
}

function selecionarMusica() {
  let input = prompt("Digite o número do gênero musical preferido (1-6):");
  let genero;
  let container = document.getElementById("resMusica");

  switch (input) {
    case "1":
      genero = "Rock";
      break;
    case "2":
      genero = "Pop";
      break;
    case "3":
      genero = "Hip Hop";
      break;
    case "4":
      genero = "Eletrônica";
      break;
    case "5":
      genero = "Jazz";
      break;
    case "6":
      genero = "Clássica";
      break;
    default:
      genero = null;
  }

  if (genero) {
    container.innerHTML =
      "Seu gênero musical preferido é: <strong>" + genero + "</strong>";
  } else {
    container.innerHTML =
      "<span style='color: red;'>Erro: Opção inválida! Escolha entre 1 e 6.</span>";
  }
}

function selecionarTema() {
  let input = prompt(
    "Escolha seu destino ideal:\n1-Praia\n2-Montanha\n3-Histórica\n4-Deserto",
  );
  let mensagem;
  let container = document.getElementById("resTema");

  switch (input) {
    case "1":
      mensagem = "Sol e mar! Explore esportes aquáticos e relaxamento.";
      break;
    case "2":
      mensagem = "Ar puro! Desenvolva suas habilidades em trilhas e escaladas.";
      break;
    case "3":
      mensagem = "Cultura pura! Explore a arquitetura e a história local.";
      break;
    case "4":
      mensagem = "Aventura radical! Descubra a resiliência e paisagens únicas.";
      break;
    default:
      mensagem = null;
  }

  if (mensagem) {
    container.innerHTML =
      mensagem +
      "<br><br><em>Dica: Desenvolva suas habilidades explorando novos horizontes!</em>";
  } else {
    container.innerHTML =
      "<span style='color: red;'>Opção inválida. Tente escolher um número da lista!</span>";
  }
}
