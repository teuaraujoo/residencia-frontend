// Comportamentos específicos da tela de erro 404 (Página Não Encontrada).

function obterCaminhoInvalido() {
  const parametros = new URLSearchParams(window.location.search);
  const paginaSolicitada = parametros.get("pagina") || parametros.get("origem");

  if (paginaSolicitada) {
    return decodeURIComponent(paginaSolicitada);
  }

  // Se acessado diretamente por erro 404 de servidor web
  const caminhoCompleto = window.location.pathname;
  if (!caminhoCompleto.endsWith("404.html") && !caminhoCompleto.endsWith("404")) {
    return caminhoCompleto;
  }

  return "Página ou recurso não encontrado";
}

function exibirCaminhoSolicitado() {
  const elementoCodigo = document.getElementById("texto-caminho-solicitado");
  const containerCaixa = document.getElementById("caixa-caminho-solicitado");

  if (!elementoCodigo) return;

  const caminho = obterCaminhoInvalido();

  if (caminho && caminho !== "Página ou recurso não encontrado") {
    elementoCodigo.textContent = caminho;
    if (containerCaixa) {
      containerCaixa.style.display = "inline-flex";
    }
  } else if (containerCaixa) {
    containerCaixa.style.display = "none";
  }
}

function voltarPaginaAnterior() {
  if (window.history.length > 1) {
    window.history.back();
  } else {
    // Caso tenha sido aberta diretamente em uma nova aba
    const estaNaPastaPages = window.location.pathname.includes("/pages/");
    const destinoInicial = estaNaPastaPages ? "horarios.html" : "pages/horarios.html";
    window.location.href = destinoInicial;
  }
}

function ajustarLinksAtalhos() {
  const estaNaPastaPages = window.location.pathname.includes("/pages/");
  const atalhos = document.querySelectorAll(".item-atalho-rapido, .botao-acao-erro.primario");

  atalhos.forEach(function (link) {
    const hrefOriginal = link.getAttribute("href");
    if (!hrefOriginal || hrefOriginal.startsWith("javascript:") || hrefOriginal.startsWith("#")) {
      return;
    }

    if (!estaNaPastaPages && !hrefOriginal.startsWith("pages/")) {
      link.setAttribute("href", `pages/${hrefOriginal}`);
    }
  });
}

function inicializarTela404() {
  exibirCaminhoSolicitado();
  ajustarLinksAtalhos();
}

document.addEventListener("DOMContentLoaded", inicializarTela404);
