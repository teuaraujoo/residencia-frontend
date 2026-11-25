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
        <!-- 1. DROPDOWN DE FAQ / AJUDA -->
        <div class="item-dropdown-topo" id="container-dropdown-faq">
          <button
            type="button"
            class="btn-icon"
            id="botao-dropdown-faq"
            aria-expanded="false"
            aria-haspopup="true"
            aria-label="Central de Ajuda e Dúvidas Frequentes"
            onclick="alternarDropdownMenu('faq')"
          >
            <i class="fa-regular fa-circle-question"></i>
          </button>

          <div class="menu-dropdown menu-dropdown-faq" id="menu-dropdown-faq" role="menu">
            <div class="cabecalho-dropdown">
              <div class="titulo-grupo-dropdown">
                <i class="fa-solid fa-circle-question icone-destaque-azul"></i>
                <h3>Dúvidas Frequentes (FAQ)</h3>
              </div>
              <span class="subtitulo-dropdown">Respostas rápidas para sua rotina acadêmica</span>
            </div>

            <div class="corpo-dropdown corpo-faq">
              <details class="item-faq" open>
                <summary>
                  <span>Como emitir declaração de matrícula?</span>
                  <i class="fa-solid fa-chevron-down icone-seta-faq"></i>
                </summary>
                <p>
                  Acesse o menu <strong>Documentos</strong> na barra lateral e clique em "PDF" ou "Visualizar" no card de Declaração de Matrícula para download imediato autenticado com QR Code.
                </p>
              </details>

              <details class="item-faq">
                <summary>
                  <span>Como justificar faltas médicas ou ausências?</span>
                  <i class="fa-solid fa-chevron-down icone-seta-faq"></i>
                </summary>
                <p>
                  Atestados médicos ou comprovantes legais devem ser anexados na <strong>Secretaria Virtual</strong> em até 72 horas úteis após a data do afastamento.
                </p>
              </details>

              <details class="item-faq">
                <summary>
                  <span>Qual o critério para aprovação nas disciplinas?</span>
                  <i class="fa-solid fa-chevron-down icone-seta-faq"></i>
                </summary>
                <p>
                  A aprovação direta requer média semestral igual ou superior a <strong>7,0</strong> e frequência mínima de <strong>75%</strong> das aulas lecionadas no período.
                </p>
              </details>

              <details class="item-faq">
                <summary>
                  <span>Onde consultar os horários de monitoria?</span>
                  <i class="fa-solid fa-chevron-down icone-seta-faq"></i>
                </summary>
                <p>
                  Os plantões e horários de monitoria são atualizados semanalmente no card lateral da tela de <strong>Atividades</strong> e divulgados pelos docentes no AVA.
                </p>
              </details>

              <details class="item-faq">
                <summary>
                  <span>Qual o prazo para revisão de notas de prova?</span>
                  <i class="fa-solid fa-chevron-down icone-seta-faq"></i>
                </summary>
                <p>
                  O estudante tem até <strong>48 horas</strong> após a publicação oficial da nota no portal para solicitar a revisão fundamentada ao professor responsável.
                </p>
              </details>
            </div>

            <div class="rodape-dropdown">
              <button type="button" class="link-rodape-dropdown" onclick="abrirSuporteSecretaria(event)">
                <i class="fa-solid fa-headset"></i> Precisa de mais orientações? Fale com a Secretaria
              </button>
            </div>
          </div>
        </div>

        <!-- 2. DROPDOWN DE NOTIFICAÇÕES -->
        <div class="item-dropdown-topo" id="container-dropdown-notificacoes">
          <button
            type="button"
            class="btn-icon btn-notification"
            id="botao-dropdown-notificacoes"
            aria-expanded="false"
            aria-haspopup="true"
            aria-label="Notificações acadêmicas"
            onclick="alternarDropdownMenu('notificacoes')"
          >
            <i class="fa-regular fa-bell"></i>
            <span class="notification-badge" id="badge-contador-notificacoes">3</span>
          </button>

          <div class="menu-dropdown menu-dropdown-notificacoes" id="menu-dropdown-notificacoes" role="menu">
            <div class="cabecalho-dropdown flex-entre">
              <div class="titulo-grupo-dropdown">
                <h3>Notificações</h3>
                <span class="pill-contador-nao-lidas" id="pill-contador-nao-lidas">3 novas</span>
              </div>
              <button type="button" class="botao-marcar-lidas" onclick="marcarTodasNotificacoesComoLidas()">
                Marcar todas como lidas
              </button>
            </div>

            <div class="corpo-dropdown lista-notificacoes" id="lista-notificacoes-container">
              <div class="item-notificacao nao-lida" onclick="marcarNotificacaoComoLida(this)">
                <div class="icone-notificacao nota">
                  <i class="fa-regular fa-clipboard"></i>
                </div>
                <div class="conteudo-notificacao">
                  <strong class="titulo-notificacao">Nova nota publicada</strong>
                  <p class="descricao-notificacao">Prof. Marcos Vinícius lançou as notas da Prova Oficial 1 de Engenharia de Requisitos.</p>
                  <span class="tempo-notificacao"><i class="fa-regular fa-clock"></i> Há 25 minutos</span>
                </div>
                <span class="ponto-nao-lida"></span>
              </div>

              <div class="item-notificacao nao-lida" onclick="marcarNotificacaoComoLida(this)">
                <div class="icone-notificacao prazo">
                  <i class="fa-regular fa-calendar-xmark"></i>
                </div>
                <div class="conteudo-notificacao">
                  <strong class="titulo-notificacao">Prazo de Entrega Próximo</strong>
                  <p class="descricao-notificacao">O Trabalho Prático 2 de Banco de Dados encerra amanhã às 23:59 no AVA.</p>
                  <span class="tempo-notificacao"><i class="fa-regular fa-clock"></i> Há 2 horas</span>
                </div>
                <span class="ponto-nao-lida"></span>
              </div>

              <div class="item-notificacao nao-lida" onclick="marcarNotificacaoComoLida(this)">
                <div class="icone-notificacao documento">
                  <i class="fa-regular fa-file-lines"></i>
                </div>
                <div class="conteudo-notificacao">
                  <strong class="titulo-notificacao">Histórico Escolar emitido</strong>
                  <p class="descricao-notificacao">Sua solicitação de emissão digital do histórico foi concluída com sucesso.</p>
                  <span class="tempo-notificacao"><i class="fa-regular fa-clock"></i> Ontem às 16:40</span>
                </div>
                <span class="ponto-nao-lida"></span>
              </div>

              <div class="item-notificacao" onclick="marcarNotificacaoComoLida(this)">
                <div class="icone-notificacao aviso">
                  <i class="fa-solid fa-bullhorn"></i>
                </div>
                <div class="conteudo-notificacao">
                  <strong class="titulo-notificacao">Aviso de Sala de Aula</strong>
                  <p class="descricao-notificacao">A aula de Redes de Computadores foi transferida temporariamente para o Laboratório 04.</p>
                  <span class="tempo-notificacao"><i class="fa-regular fa-clock"></i> Há 3 dias</span>
                </div>
              </div>
            </div>

            <div class="rodape-dropdown">
              <button type="button" class="link-rodape-dropdown" onclick="limparTodasNotificacoes()">
                <i class="fa-solid fa-check-double"></i> Limpar notificações lidas
              </button>
            </div>
          </div>
        </div>

        <!-- 3. DROPDOWN DE USUÁRIO (PERFIL E LOGOUT) -->
        <div class="item-dropdown-topo" id="container-dropdown-usuario">
          <div
            class="user-profile"
            id="botao-dropdown-usuario"
            aria-expanded="false"
            aria-haspopup="true"
            role="button"
            tabindex="0"
            aria-label="Menu do usuário Lucas Albuquerque"
            onclick="alternarDropdownMenu('usuario')"
            onkeydown="tratarTecladoUsuario(event)"
          >
            <img src="${prefixoAssets}images/profile.png" alt="Lucas Albuquerque Perfil" class="avatar">
            <div class="user-details">
              <span class="user-name">Lucas Albuquerque <i class="fa-solid fa-chevron-down"></i></span>
              <span class="user-id">Matrícula: 202301489</span>
            </div>
          </div>

          <div class="menu-dropdown menu-dropdown-usuario" id="menu-dropdown-usuario" role="menu">
            <div class="cabecalho-usuario-dropdown">
              <img src="${prefixoAssets}images/profile.png" alt="Foto de perfil" class="avatar-dropdown">
              <div class="dados-usuario-dropdown">
                <strong class="nome-completo-usuario">Lucas Albuquerque</strong>
                <span class="email-usuario">lucas.albuquerque@academico.edu.br</span>
                <span class="curso-usuario">Engenharia de Software • 6º Período</span>
              </div>
            </div>

            <div class="divisor-dropdown"></div>

            <ul class="lista-opcoes-usuario">
              <li>
                <a href="#" class="item-opcao-usuario" onclick="abrirModalUsuario('perfil', event)">
                  <i class="fa-regular fa-id-card"></i>
                  <div>
                    <span>Meus Dados Cadastrais</span>
                    <small>Matrícula, CPF e dados acadêmicos</small>
                  </div>
                </a>
              </li>
              <li>
                <a href="#" class="item-opcao-usuario" onclick="abrirModalUsuario('seguranca', event)">
                  <i class="fa-solid fa-shield-halved"></i>
                  <div>
                    <span>Segurança & Senha</span>
                    <small>Alteração de senha e credenciais</small>
                  </div>
                </a>
              </li>
              <li>
                <a href="#" class="item-opcao-usuario" onclick="abrirModalUsuario('preferencias', event)">
                  <i class="fa-solid fa-sliders"></i>
                  <div>
                    <span>Preferências</span>
                    <small>Avisos, e-mail e tema da interface</small>
                  </div>
                </a>
              </li>
            </ul>

            <div class="divisor-dropdown"></div>

            <div class="rodape-usuario-dropdown">
              <button type="button" class="botao-sair-conta" onclick="executarLogout()">
                <i class="fa-solid fa-arrow-right-from-bracket"></i>
                <span>Sair da conta</span>
              </button>
            </div>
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

    const imagens = estruturaLayout.querySelectorAll("img.avatar, img.avatar-dropdown");
    imagens.forEach(function (img) {
      img.src = "assets/images/profile.png";
    });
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

// ==========================================================================
// CONTROLE DOS MENUS DROPDOWN DO CABEÇALHO (FAQ, NOTIFICAÇÕES E USUÁRIO)
// ==========================================================================

function fecharTodosDropdowns() {
  const dropdowns = document.querySelectorAll(".menu-dropdown");
  const botoesGatilho = document.querySelectorAll(".btn-icon, .user-profile");

  dropdowns.forEach(function (menu) {
    menu.classList.remove("aberto");
  });

  botoesGatilho.forEach(function (botao) {
    botao.setAttribute("aria-expanded", "false");
  });
}

function alternarDropdownMenu(tipo) {
  const menuAlvo = document.getElementById(`menu-dropdown-${tipo}`);
  const botaoGatilho = document.getElementById(`botao-dropdown-${tipo}`);

  if (!menuAlvo) return;

  const jaEstavaAberto = menuAlvo.classList.contains("aberto");

  fecharTodosDropdowns();

  if (!jaEstavaAberto) {
    menuAlvo.classList.add("aberto");
    if (botaoGatilho) {
      botaoGatilho.setAttribute("aria-expanded", "true");
    }
  }
}

function tratarTecladoUsuario(evento) {
  if (evento.key === "Enter" || evento.key === " ") {
    evento.preventDefault();
    alternarDropdownMenu("usuario");
  }
}

// Fechamento ao clicar fora dos menus ou pressionar Escape
document.addEventListener("click", function (evento) {
  const clicouEmDropdown = evento.target.closest(".item-dropdown-topo");
  if (!clicouEmDropdown) {
    fecharTodosDropdowns();
  }
});

document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") {
    fecharTodosDropdowns();
  }
});

// Ações de Notificações
function atualizarContadorNotificacoes() {
  const listaNaoLidas = document.querySelectorAll(".item-notificacao.nao-lida");
  const totalNaoLidas = listaNaoLidas.length;
  const badge = document.getElementById("badge-contador-notificacoes");
  const pillTexto = document.getElementById("pill-contador-nao-lidas");

  if (badge) {
    if (totalNaoLidas > 0) {
      badge.textContent = totalNaoLidas;
      badge.style.display = "grid";
    } else {
      badge.style.display = "none";
    }
  }

  if (pillTexto) {
    pillTexto.textContent = totalNaoLidas > 0 ? `${totalNaoLidas} novas` : "Nenhuma nova";
  }
}

function marcarNotificacaoComoLida(elementoItem) {
  if (elementoItem && elementoItem.classList.contains("nao-lida")) {
    elementoItem.classList.remove("nao-lida");
    const ponto = elementoItem.querySelector(".ponto-nao-lida");
    if (ponto) ponto.remove();
    atualizarContadorNotificacoes();
  }
}

function marcarTodasNotificacoesComoLidas() {
  const itensNaoLidos = document.querySelectorAll(".item-notificacao.nao-lida");
  itensNaoLidos.forEach(function (item) {
    item.classList.remove("nao-lida");
    const ponto = item.querySelector(".ponto-nao-lida");
    if (ponto) ponto.remove();
  });
  atualizarContadorNotificacoes();
}

function limparTodasNotificacoes() {
  const container = document.getElementById("lista-notificacoes-container");
  if (container) {
    container.innerHTML = `
      <div class="notificacoes-vazias">
        <i class="fa-regular fa-bell-slash"></i>
        <p>Você não possui novas notificações no momento.</p>
      </div>
    `;
    atualizarContadorNotificacoes();
  }
}

// Ações do Usuário & Logout
function executarLogout() {
  fecharTodosDropdowns();
  const confirmar = window.confirm("Deseja realmente encerrar sua sessão no Portal do Aluno?");
  if (confirmar) {
    const destinoLogin = estaNaPastaPages ? "../index.html" : "index.html";
    window.location.href = destinoLogin;
  }
}

function abrirSuporteSecretaria(evento) {
  if (evento) evento.preventDefault();
  fecharTodosDropdowns();
  alert("Redirecionando para atendimento prioritário na Secretaria Virtual...");
}

function abrirModalUsuario(tipo, evento) {
  if (evento) evento.preventDefault();
  fecharTodosDropdowns();
  const titulos = {
    perfil: "Dados Cadastrais do Aluno: Lucas Albuquerque (Matrícula: 202301489).",
    seguranca: "Segurança da Conta: Gerenciamento de senha e 2FA.",
    preferencias: "Preferências do Portal: Notificações e acessibilidade."
  };
  alert(titulos[tipo] || "Configurações do usuário.");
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

    const urlDestino = new URL(link.href, window.location.origin);
    if (urlDestino.origin !== window.location.origin) {
      return;
    }

    if (href.includes("404.html")) {
      return;
    }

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
