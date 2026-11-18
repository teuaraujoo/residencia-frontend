// Comportamentos compartilhados entre as páginas do Portal do Aluno.

const estaNaPastaPages = window.location.pathname.replace(/\\/g, "/").includes("/pages/");
const prefixoAssets = estaNaPastaPages ? "../assets/" : "assets/";
const prefixoPaginas = estaNaPastaPages ? "" : "pages/";
const CAMINHO_LAYOUT_PADRAO = `${prefixoAssets}componentes/layout-padrao.html`;

const HTML_LAYOUT_PADRAO = `
<div class="app-container">
  <aside class="sidebar">
    <div>
      <div class="sidebar-brand">
        <i class="fa-solid fa-graduation-cap brand-icon"></i>
        <div class="brand-info">
          <span class="brand-title">Portal Aluno</span>
          <span class="brand-subtitle">Graduação</span>
        </div>
      </div>

      <nav class="sidebar-menu">
        <span class="menu-heading">MENU ACADÊMICO</span>
        <ul>
          <li>
            <a href="${prefixoPaginas}home.html"><i class="fa-solid fa-house"></i> Home</a>
          </li>
          <li>
            <a href="${prefixoPaginas}horarios.html"><i class="fa-regular fa-clock"></i> Horários</a>
          </li>
          <li>
            <a href="${prefixoPaginas}frequencia.html"><i class="fa-solid fa-chart-simple"></i> Frequência</a>
          </li>
          <li>
            <a href="${prefixoPaginas}notas.html"><i class="fa-regular fa-clipboard"></i> Notas</a>
          </li>
          <li>
            <a href="${prefixoPaginas}atividades.html">
              <i class="fa-regular fa-rectangle-list"></i> Atividades
              <span class="badge">4</span>
            </a>
          </li>
          <li>
            <a href="${prefixoPaginas}calendario.html"><i class="fa-regular fa-calendar-days"></i> Calendário</a>
          </li>
          <li>
            <a href="${prefixoPaginas}documentos.html"><i class="fa-regular fa-folder-closed"></i> Documentos</a>
          </li>
        </ul>
      </nav>
    </div>

    <div class="sidebar-footer">
      <div class="support-card">
        <div class="support-header">
          <i class="fa-solid fa-headset"></i>
          <strong>Secretaria Virtual</strong>
        </div>
        <p>Atendimento rápido para protocolos e suporte ao acadêmico.</p>
        <button class="btn-support"><i class="fa-regular fa-file-lines"></i> Emitir Atestado</button>
      </div>
      <div class="system-version">
        Ano Letivo 2026 • v2.4
      </div>
    </div>
  </aside>

  <div class="main-container" id="area-principal-layout">
    <header class="topbar">
      <div class="semester-pill">
        <span class="status-indicator"></span>
        Semestre 2026/2 — Engenharia de Software
      </div>

      <div class="topbar-actions">
        <button class="btn-icon" aria-label="Ajuda"><i class="fa-regular fa-circle-question"></i></button>
        <button class="btn-icon btn-notification" aria-label="Notificações">
          <i class="fa-regular fa-bell"></i>
          <span class="notification-badge">3</span>
        </button>
        <div class="user-profile">
          <img src="${prefixoAssets}images/profile.png" alt="Lucas Albuquerque Perfil" class="avatar">
          <div class="user-details">
            <span class="user-name">Lucas Albuquerque <i class="fa-solid fa-chevron-down"></i></span>
            <span class="user-id">Matrícula: 202301489</span>
          </div>
        </div>
      </div>
    </header>
  </div>
</div>
`;

function garantirIconesEFontes() {
  const possuiIconeAba = document.querySelector('link[rel*="icon"]');
  if (!possuiIconeAba) {
    const linkIconeAba = document.createElement("link");
    linkIconeAba.rel = "shortcut icon";
    linkIconeAba.href = `${prefixoAssets}images/graduation-cap-solid.png`;
    linkIconeAba.type = "image/png";
    document.head.appendChild(linkIconeAba);
  }

  const possuiFontAwesome = document.querySelector('link[href*="font-awesome"]');
  if (!possuiFontAwesome) {
    const linkIcones = document.createElement("link");
    linkIcones.rel = "stylesheet";
    linkIcones.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
    document.head.appendChild(linkIcones);
  }

  const possuiFonteInter = document.querySelector('link[href*="family=Inter"]');
  if (!possuiFonteInter) {
    const linkFonte = document.createElement("link");
    linkFonte.rel = "stylesheet";
    linkFonte.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap";
    document.head.appendChild(linkFonte);
  }
}

function destacarItemMenuAtivo(raizLayout) {
  const caminhoFormatado = window.location.pathname.replace(/\\/g, "/");
  const nomeArquivoAtual = caminhoFormatado.split("/").pop() || "";
  const linksMenu = raizLayout.querySelectorAll(".sidebar-menu a");

  linksMenu.forEach(function (link) {
    const itemLista = link.parentElement;
    const destinoLink = (link.getAttribute("href") || "").split("/").pop();
    if (destinoLink && destinoLink === nomeArquivoAtual) {
      itemLista.classList.add("active");
    } else {
      itemLista.classList.remove("active");
    }
  });
}

function normalizarLinksLayout(estruturaLayout) {
  if (!estaNaPastaPages) {
    const linksSidebar = estruturaLayout.querySelectorAll(".sidebar-menu a");
    linksSidebar.forEach(function (link) {
      const hrefOriginal = link.getAttribute("href");
      if (hrefOriginal && !hrefOriginal.startsWith("pages/") && !hrefOriginal.startsWith("http")) {
        link.setAttribute("href", `pages/${hrefOriginal}`);
      }
    });

    const imagemPerfil = estruturaLayout.querySelector(".avatar");
    if (imagemPerfil) {
      imagemPerfil.src = "assets/images/profile.png";
    }
  }
}

function aplicarLayoutNaPagina(htmlLayout, conteudoPagina) {
  const containerTemporario = document.createElement("div");
  containerTemporario.innerHTML = htmlLayout.trim();

  const estruturaLayout = containerTemporario.firstElementChild;
  normalizarLinksLayout(estruturaLayout);

  const areaPrincipal = estruturaLayout.querySelector("#area-principal-layout");

  conteudoPagina.classList.add("page-content");
  areaPrincipal.appendChild(conteudoPagina);

  destacarItemMenuAtivo(estruturaLayout);

  const cabecalhoAntigo = document.querySelector("body > header");
  if (cabecalhoAntigo) {
    cabecalhoAntigo.remove();
  }

  document.body.insertBefore(estruturaLayout, document.body.firstChild);
}

// Intercepta cliques em links HTML para garantir redirecionamento caso o arquivo não exista
function redirecionarPara404(caminhoTentado) {
  const urlDestino = estaNaPastaPages
    ? `404.html?pagina=${encodeURIComponent(caminhoTentado)}`
    : `pages/404.html?pagina=${encodeURIComponent(caminhoTentado)}`;
  window.location.href = urlDestino;
}

function configurarInterceptadorLinksNaoExistentes() {
  document.addEventListener("click", function (evento) {
    const link = evento.target.closest("a");
    if (!link) return;

    const href = link.getAttribute("href");
    if (
      !href ||
      href.startsWith("#") ||
      href.startsWith("javascript:") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:")
    ) {
      return;
    }

    // Apenas links do mesmo domínio terminados em .html ou caminhos relativos
    const urlDestino = new URL(link.href, window.location.origin);
    if (urlDestino.origin !== window.location.origin) {
      return;
    }

    // Se estiver apontando para a própria página de erro 404, deixa prosseguir normalmente
    if (href.includes("404.html")) {
      return;
    }

    // Se aponta para um .html, testa se o arquivo existe antes de deixar quebrar na tela padrão
    if (urlDestino.pathname.endsWith(".html") || !urlDestino.pathname.includes(".")) {
      evento.preventDefault();
      fetch(link.href, { method: "HEAD" })
        .then(function (resposta) {
          if (resposta.ok) {
            window.location.href = link.href;
          } else {
            redirecionarPara404(href);
          }
        })
        .catch(function () {
          redirecionarPara404(href);
        });
    }
  });
}

async function inicializarLayoutPadrao() {
  const jaPossuiSidebar = document.querySelector(".sidebar");
  const conteudoPagina = document.querySelector("main.page-content");

  garantirIconesEFontes();
  configurarInterceptadorLinksNaoExistentes();

  if (jaPossuiSidebar || !conteudoPagina) {
    return;
  }

  try {
    const resposta = await fetch(CAMINHO_LAYOUT_PADRAO);
    if (!resposta.ok) {
      throw new Error("Falha ao buscar layout padrão");
    }
    const htmlRemoto = await resposta.text();
    aplicarLayoutNaPagina(htmlRemoto, conteudoPagina);
  } catch (erro) {
    aplicarLayoutNaPagina(HTML_LAYOUT_PADRAO, conteudoPagina);
  }
}

inicializarLayoutPadrao();
