// Comportamentos compartilhados entre as páginas do Portal do Aluno.

const CHAVE_SESSAO_AUTENTICADA = "portal-aluno-sessao";
const estaNaPastaPages = window.location.pathname.replace(/\\/g, "/").includes("/pages/");
const prefixoAssets = estaNaPastaPages ? "../assets/" : "assets/";
const prefixoPaginas = estaNaPastaPages ? "" : "pages/";
const CAMINHO_LAYOUT_PADRAO = `${prefixoAssets}componentes/layout-padrao.html`;

// ==========================================================================
// ENVELOPE DE AUTENTICAÇÃO E PROTEÇÃO DE ROTAS DO PORTAL
// ==========================================================================

function obterSessaoAutenticada() {
  const bruto = sessionStorage.getItem(CHAVE_SESSAO_AUTENTICADA) || localStorage.getItem(CHAVE_SESSAO_AUTENTICADA);
  if (!bruto) {
    return null;
  }

  try {
    const sessao = JSON.parse(bruto);
    if (sessao && sessao.autenticado === true && sessao.email) {
      if (sessao.curso === "Engenharia de Software" || sessao.periodo === "6º Período") {
        sessao.curso = "3° ano do EM";
        sessao.periodo = "";
      }
      return sessao;
    }
  } catch (erro) {
    return null;
  }

  return null;
}

function estaAutenticado() {
  return Boolean(obterSessaoAutenticada());
}

function salvarSessaoAutenticada(dadosUsuario, manterConectado) {
  const registro = JSON.stringify({
    ...dadosUsuario,
    autenticado: true,
    autenticadoEm: new Date().toISOString()
  });

  sessionStorage.setItem(CHAVE_SESSAO_AUTENTICADA, registro);
  if (manterConectado) {
    localStorage.setItem(CHAVE_SESSAO_AUTENTICADA, registro);
  } else {
    localStorage.removeItem(CHAVE_SESSAO_AUTENTICADA);
  }
}

function encerrarSessaoAutenticada() {
  sessionStorage.removeItem(CHAVE_SESSAO_AUTENTICADA);
  localStorage.removeItem(CHAVE_SESSAO_AUTENTICADA);
}

function estaNaPaginaDeLogin() {
  if (document.body && document.body.classList.contains("pagina-de-login")) {
    return true;
  }

  const caminho = window.location.pathname.replace(/\\/g, "/").toLowerCase();
  return !estaNaPastaPages && (caminho.endsWith("/") || caminho.endsWith("/index.html"));
}

function obterDestinoParaLogin() {
  const caminhoLogin = estaNaPastaPages ? "../index.html" : "index.html";
  const caminhoAtual = window.location.pathname.replace(/\\/g, "/");
  const nomeArquivo = caminhoAtual.split("/").pop() || "";

  if (estaNaPastaPages && nomeArquivo && nomeArquivo !== "404.html") {
    return `${caminhoLogin}?destino=${encodeURIComponent(`pages/${nomeArquivo}`)}`;
  }

  return caminhoLogin;
}

/**
 * Envelope de proteção: garante que apenas usuários autenticados acessem
 * as telas internas do portal. Caso contrário, oculta a tela e redireciona para o login.
 */
function envolverPortalAutenticado(aoAutenticar) {
  const autenticado = estaAutenticado();

  if (estaNaPaginaDeLogin()) {
    if (autenticado) {
      window.location.replace("pages/home.html");
    }
    return;
  }

  if (!autenticado) {
    document.documentElement.style.visibility = "hidden";
    window.location.replace(obterDestinoParaLogin());
    return;
  }

  aoAutenticar(obterSessaoAutenticada());
}

window.obterSessaoAutenticada = obterSessaoAutenticada;
window.estaAutenticado = estaAutenticado;
window.salvarSessaoAutenticada = salvarSessaoAutenticada;
window.encerrarSessaoAutenticada = encerrarSessaoAutenticada;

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
        <button type="button" class="btn-support" id="botao-emitir-atestado-sidebar" onclick="abrirModalEmitirAtestado()"><i class="fa-regular fa-file-lines"></i> Emitir Atestado</button>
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
        Semestre 2026/2 — 3° ano do EM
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
                <span class="email-usuario">lucas@email.com</span>
                <span class="curso-usuario">3° ano do EM</span>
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

function hidratarUsuarioAutenticado(raizLayout, sessao) {
  if (!raizLayout || !sessao) return;

  const elementoNomeTopo = raizLayout.querySelector(".user-name");
  const elementoMatricula = raizLayout.querySelector(".user-id");
  const elementoNomeDropdown = raizLayout.querySelector(".nome-completo-usuario");
  const elementoEmailDropdown = raizLayout.querySelector(".email-usuario");
  const elementoCursoDropdown = raizLayout.querySelector(".curso-usuario");

  if (elementoNomeTopo && sessao.nome) {
    elementoNomeTopo.innerHTML = `${sessao.nome} <i class="fa-solid fa-chevron-down"></i>`;
  }
  if (elementoMatricula && sessao.matricula) {
    elementoMatricula.textContent = `Matrícula: ${sessao.matricula}`;
  }
  if (elementoNomeDropdown && sessao.nome) {
    elementoNomeDropdown.textContent = sessao.nome;
  }
  if (elementoEmailDropdown && sessao.email) {
    elementoEmailDropdown.textContent = sessao.email;
  }
  if (elementoCursoDropdown && sessao.curso) {
    const periodoTexto = sessao.periodo ? ` • ${sessao.periodo}` : "";
    elementoCursoDropdown.textContent = `${sessao.curso}${periodoTexto}`;
  }
}

function aplicarLayoutNaPagina(htmlLayout, conteudoPagina, sessao) {
  const containerTemporario = document.createElement("div");
  containerTemporario.innerHTML = htmlLayout.trim();

  const estruturaLayout = containerTemporario.firstElementChild;
  normalizarLinksLayout(estruturaLayout);
  hidratarUsuarioAutenticado(estruturaLayout, sessao);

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
    encerrarSessaoAutenticada();
    const destinoLogin = estaNaPastaPages ? "../index.html" : "index.html";
    window.location.href = destinoLogin;
  }
}

function abrirSuporteSecretaria(evento) {
  if (evento) evento.preventDefault();
  fecharTodosDropdowns();
  abrirModalEmitirAtestado();
}

function abrirModalUsuario(tipo, evento) {
  if (evento) evento.preventDefault();
  fecharTodosDropdowns();
  const sessao = obterSessaoAutenticada() || {
    nome: "Lucas Albuquerque",
    matricula: "202301489",
    email: "lucas@email.com"
  };
  const titulos = {
    perfil: `Dados Cadastrais: ${sessao.nome} (Matrícula: ${sessao.matricula} • ${sessao.email}).`,
    seguranca: "Segurança da Conta: Gerenciamento de senha e autenticação ativa.",
    preferencias: "Preferências do Portal: Notificações e acessibilidade."
  };
  alert(titulos[tipo] || "Configurações do usuário.");
}

// ==========================================================================
// FLUXO DE EMISSÃO DE ATESTADO (BOTÃO DA SIDEBAR)
// ==========================================================================

let temporizadorToastPortal = null;
let dadosUltimoAtestado = null;

function escaparHtml(texto) {
  const mapa = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  };
  return String(texto || "").replace(/[&<>"']/g, function (caractere) {
    return mapa[caractere];
  });
}

function exibirToastPortal(mensagem) {
  let toast = document.getElementById("toast-portal");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast-portal";
    toast.className = "toast-portal";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.innerHTML = '<i class="fa-solid fa-circle-check"></i><span id="toast-portal-texto"></span>';
    document.body.appendChild(toast);
  }

  const texto = document.getElementById("toast-portal-texto");
  if (texto) {
    texto.textContent = mensagem;
  }

  toast.classList.add("ativo");
  if (temporizadorToastPortal) {
    clearTimeout(temporizadorToastPortal);
  }
  temporizadorToastPortal = setTimeout(function () {
    toast.classList.remove("ativo");
  }, 2800);
}

function obterDataAtualEmPortugues() {
  const agora = new Date();
  const dia = String(agora.getDate()).padStart(2, "0");
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const ano = agora.getFullYear();
  const hora = String(agora.getHours()).padStart(2, "0");
  const minuto = String(agora.getMinutes()).padStart(2, "0");
  return { data: `${dia}/${mes}/${ano}`, hora: `${hora}:${minuto}` };
}

function gerarCodigoAutenticacaoAtestado() {
  const numeroAleatorio = Math.floor(100000 + Math.random() * 900000);
  return `ATEST-2026-${numeroAleatorio}`;
}

function construirTextoAtestado(tipo, finalidade, incluirValidacao) {
  const sessao = obterSessaoAutenticada() || {
    nome: "Lucas Albuquerque",
    matricula: "202301489",
    email: "lucas@email.com",
    curso: "3° ano do EM",
    periodo: ""
  };

  const complementosPorTipo = {
    "Atestado de Matrícula Regular":
      "encontra-se regularmente matriculado(a) e com vínculo acadêmico ativo no semestre letivo 2026/2",
    "Atestado de Frequência Acadêmica":
      "mantém frequência global regular de 94% nas disciplinas em curso no semestre letivo 2026/2, cumprindo integralmente o mínimo regimental de 75%",
    "Atestado de Vínculo para Estágio":
      "está regularmente matriculado(a) no semestre 2026/2 e apto(a) à realização de estágio curricular supervisionado ou não obrigatório",
    "Atestado de Grade e Horários":
      "frequenta regularmente as aulas no turno noturno/vespertino conforme grade horária oficial do semestre 2026/2"
  };

  const descricaoTipo = complementosPorTipo[tipo] || complementosPorTipo["Atestado de Matrícula Regular"];
  const blocoCarga = incluirValidacao
    ? " Possui carga horária semanal de 20 horas presenciais em laboratório e atividades práticas."
    : "";
  const textoPeriodo = sessao.periodo ? ` (${escaparHtml(sessao.periodo)})` : "";

  return `Atestamos, para fins de <b>${escaparHtml(finalidade)}</b>, que o(a) discente <b>${escaparHtml(sessao.nome)}</b>, ` +
    `portador(a) da matrícula nº <b>${escaparHtml(sessao.matricula)}</b> e e-mail institucional <b>${escaparHtml(sessao.email)}</b>, ` +
    `${descricaoTipo} da turma <b>${escaparHtml(sessao.curso || "3° ano do EM")}</b>${textoPeriodo}.${blocoCarga}`;
}

function atualizarIndicadorEtapasAtestado(etapaAtiva) {
  const itens = document.querySelectorAll("#modal-emitir-atestado .etapa-item");
  itens.forEach(function (item, indice) {
    const numeroEtapa = indice + 1;
    item.classList.remove("ativa", "concluida");
    if (numeroEtapa < etapaAtiva) {
      item.classList.add("concluida");
    } else if (numeroEtapa === etapaAtiva) {
      item.classList.add("ativa");
    }
  });
}

function alternarEtapaAtestado(etapa) {
  const secoes = [1, 2, 3];
  secoes.forEach(function (numero) {
    const corpo = document.getElementById(`atestado-etapa-${numero}`);
    const rodape = document.getElementById(`atestado-rodape-${numero}`);
    if (corpo) corpo.hidden = numero !== etapa;
    if (rodape) rodape.hidden = numero !== etapa;
  });
  atualizarIndicadorEtapasAtestado(etapa);
}

function gerarPrevisualizacaoAtestado() {
  const campoTipo = document.getElementById("atestado-tipo");
  const campoFinalidade = document.getElementById("atestado-finalidade");
  const campoObservacoes = document.getElementById("atestado-observacoes");
  const campoValidacao = document.getElementById("atestado-incluir-validacao");

  if (!campoTipo || !campoFinalidade) return;

  const tipo = campoTipo.value;
  const finalidade = campoFinalidade.value;
  const observacoes = campoObservacoes ? campoObservacoes.value.trim() : "";
  const incluirValidacao = campoValidacao ? campoValidacao.checked : true;
  const { data, hora } = obterDataAtualEmPortugues();
  const codigo = gerarCodigoAutenticacaoAtestado();

  dadosUltimoAtestado = {
    tipo,
    finalidade,
    observacoes,
    incluirValidacao,
    data,
    hora,
    codigo
  };

  const containerPrevia = document.getElementById("container-previa-atestado");
  if (containerPrevia) {
    const blocoObservacao = observacoes
      ? `<p class="texto-folha-atestado"><b>Observações registradas:</b> ${escaparHtml(observacoes)}</p>`
      : "";
    const blocoSelo = incluirValidacao
      ? `<span>Autenticação digital ICP-Brasil • Emitido em ${data} às ${hora}</span><br><small>Código verificador: <b>${codigo}</b></small>`
      : `<span>Emitido eletronicamente pelo Portal do Aluno em ${data} às ${hora}</span>`;

    containerPrevia.innerHTML = `
      <div class="papel-timbrado-atestado" id="folha-oficial-atestado">
        <div class="cabecalho-folha-atestado">
          <i class="fa-solid fa-building-columns" aria-hidden="true"></i>
          <h4>Faculdade de Tecnologia e Engenharia</h4>
          <span>Secretaria de Registro e Controle Acadêmico</span>
        </div>

        <h3 class="titulo-folha-atestado">${escaparHtml(tipo)}</h3>

        <p class="texto-folha-atestado">
          ${construirTextoAtestado(tipo, finalidade, incluirValidacao)}
        </p>

        ${blocoObservacao}

        <div class="assinatura-folha-atestado">
          <strong>Secretaria Geral de Assuntos Acadêmicos</strong>
          ${blocoSelo}
        </div>
      </div>
    `;
  }

  alternarEtapaAtestado(2);
}

function confirmarEmissaoAtestado() {
  if (!dadosUltimoAtestado) {
    gerarPrevisualizacaoAtestado();
  }

  const protocoloResumo = document.getElementById("resumo-emissao-atestado");
  if (protocoloResumo && dadosUltimoAtestado) {
    protocoloResumo.innerHTML = `
      <div class="linha-protocolo-atestado">
        <span>Documento</span>
        <strong>${escaparHtml(dadosUltimoAtestado.tipo)}</strong>
      </div>
      <div class="linha-protocolo-atestado">
        <span>Finalidade</span>
        <strong>${escaparHtml(dadosUltimoAtestado.finalidade)}</strong>
      </div>
      <div class="linha-protocolo-atestado">
        <span>Data da Emissão</span>
        <strong>${dadosUltimoAtestado.data} às ${dadosUltimoAtestado.hora}</strong>
      </div>
      <div class="linha-protocolo-atestado">
        <span>Código de Autenticação</span>
        <strong>${dadosUltimoAtestado.codigo}</strong>
      </div>
    `;
  }

  alternarEtapaAtestado(3);
  exibirToastPortal(`Atestado emitido! Código: ${dadosUltimoAtestado.codigo}`);
}

function baixarComprovanteAtestado() {
  const folha = document.getElementById("folha-oficial-atestado");
  if (!folha || !dadosUltimoAtestado) return;

  const htmlDocumento = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>${escaparHtml(dadosUltimoAtestado.tipo)} - ${dadosUltimoAtestado.codigo}</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 40px auto; max-width: 720px; color: #1e293b; line-height: 1.65; }
    .papel { border: 1.5px solid #cbd5e1; border-radius: 8px; padding: 36px; }
    .topo { text-align: center; border-bottom: 2px solid #e2e8f0; padding-bottom: 16px; margin-bottom: 24px; }
    .topo h4 { margin: 0; font-size: 16px; text-transform: uppercase; color: #0f172a; }
    .topo span { font-size: 12px; color: #64748b; }
    h3 { text-align: center; font-size: 18px; text-transform: uppercase; margin-bottom: 20px; color: #0f172a; }
    p { text-align: justify; font-size: 14px; margin-bottom: 14px; }
    .rodape { margin-top: 32px; padding-top: 14px; border-top: 1px dashed #94a3b8; text-align: center; font-size: 12px; color: #475569; }
    .rodape strong { display: block; color: #0f172a; font-size: 13px; }
  </style>
</head>
<body>
  <div class="papel">
    <div class="topo">
      <h4>Faculdade de Tecnologia e Engenharia</h4>
      <span>Secretaria de Registro e Controle Acadêmico</span>
    </div>
    <h3>${escaparHtml(dadosUltimoAtestado.tipo)}</h3>
    <p>${construirTextoAtestado(dadosUltimoAtestado.tipo, dadosUltimoAtestado.finalidade, dadosUltimoAtestado.incluirValidacao)}</p>
    ${dadosUltimoAtestado.observacoes ? `<p><b>Observações registradas:</b> ${escaparHtml(dadosUltimoAtestado.observacoes)}</p>` : ""}
    <div class="rodape">
      <strong>Secretaria Geral de Assuntos Acadêmicos</strong>
      <span>Documento emitido em ${dadosUltimoAtestado.data} às ${dadosUltimoAtestado.hora}</span><br>
      <small>Código verificador: <b>${dadosUltimoAtestado.codigo}</b></small>
    </div>
  </div>
</body>
</html>`;

  const blob = new Blob([htmlDocumento], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const linkDownload = document.createElement("a");
  linkDownload.href = url;
  linkDownload.download = `${dadosUltimoAtestado.codigo}.html`;
  document.body.appendChild(linkDownload);
  linkDownload.click();
  linkDownload.remove();
  URL.revokeObjectURL(url);

  exibirToastPortal("Comprovante do atestado baixado com sucesso!");
}

function imprimirAtestadoPdf() {
  if (!dadosUltimoAtestado) return;
  const janelaImpressao = window.open("", "_blank", "width=820,height=640");
  if (!janelaImpressao) {
    window.print();
    return;
  }

  janelaImpressao.document.write(`<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>${escaparHtml(dadosUltimoAtestado.tipo)}</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 48px auto; max-width: 700px; color: #1e293b; line-height: 1.7; }
    .topo { text-align: center; border-bottom: 2px solid #e2e8f0; padding-bottom: 16px; margin-bottom: 28px; }
    .topo h4 { margin: 0; text-transform: uppercase; font-size: 16px; }
    .topo span { font-size: 12px; color: #64748b; }
    h3 { text-align: center; text-transform: uppercase; font-size: 18px; margin-bottom: 24px; }
    p { text-align: justify; font-size: 14px; }
    .rodape { margin-top: 40px; padding-top: 16px; border-top: 1px dashed #94a3b8; text-align: center; font-size: 12px; color: #475569; }
    .rodape strong { display: block; color: #0f172a; font-size: 13px; }
  </style>
</head>
<body>
  <div class="topo">
    <h4>Faculdade de Tecnologia e Engenharia</h4>
    <span>Secretaria de Registro e Controle Acadêmico</span>
  </div>
  <h3>${escaparHtml(dadosUltimoAtestado.tipo)}</h3>
  <p>${construirTextoAtestado(dadosUltimoAtestado.tipo, dadosUltimoAtestado.finalidade, dadosUltimoAtestado.incluirValidacao)}</p>
  ${dadosUltimoAtestado.observacoes ? `<p><b>Observações registradas:</b> ${escaparHtml(dadosUltimoAtestado.observacoes)}</p>` : ""}
  <div class="rodape">
    <strong>Secretaria Geral de Assuntos Acadêmicos</strong>
    <span>Documento emitido em ${dadosUltimoAtestado.data} às ${dadosUltimoAtestado.hora}</span><br>
    <small>Código verificador: <b>${dadosUltimoAtestado.codigo}</b></small>
  </div>
</body>
</html>`);
  janelaImpressao.document.close();
  janelaImpressao.focus();
  janelaImpressao.print();
}

function garantirModalEmitirAtestado() {
  if (document.getElementById("modal-emitir-atestado")) {
    return document.getElementById("modal-emitir-atestado");
  }

  const sessao = obterSessaoAutenticada() || {
    nome: "Lucas Albuquerque",
    matricula: "202301489",
    curso: "3° ano do EM",
    periodo: "6º Período"
  };

  const modal = document.createElement("dialog");
  modal.id = "modal-emitir-atestado";
  modal.className = "modal-atestado";
  modal.setAttribute("aria-labelledby", "titulo-modal-atestado");

  modal.innerHTML = `
    <div class="conteudo-modal-atestado">
      <header class="cabecalho-modal-atestado">
        <div class="titulo-modal-atestado">
          <i class="fa-regular fa-file-lines" aria-hidden="true"></i>
          <h2 id="titulo-modal-atestado">Emitir Atestado Acadêmico</h2>
        </div>
        <button type="button" class="botao-fechar-atestado" aria-label="Fechar modal" onclick="fecharModalEmitirAtestado()">
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
      </header>

      <div class="etapas-atestado" aria-label="Etapas de emissão">
        <div class="etapa-item ativa"><span class="etapa-numero">1</span> Configurar</div>
        <div class="etapa-item"><span class="etapa-numero">2</span> Pré-visualizar</div>
        <div class="etapa-item"><span class="etapa-numero">3</span> Concluído</div>
      </div>

      <!-- ETAPA 1: CONFIGURAÇÃO -->
      <div id="atestado-etapa-1" class="corpo-modal-atestado">
        <div class="campo-atestado">
          <label for="atestado-aluno-readonly">Estudante e Vínculo Ativo</label>
          <input
            type="text"
            id="atestado-aluno-readonly"
            value="${escaparHtml(sessao.nome)} • Matrícula ${escaparHtml(sessao.matricula)} (${escaparHtml(sessao.curso || "3° ano do EM")})"
            readonly
          >
        </div>

        <div class="campo-atestado">
          <label for="atestado-tipo">Tipo de Atestado *</label>
          <select id="atestado-tipo">
            <option value="Atestado de Matrícula Regular">Atestado de Matrícula Regular</option>
            <option value="Atestado de Frequência Acadêmica">Atestado de Frequência Acadêmica</option>
            <option value="Atestado de Vínculo para Estágio">Atestado de Vínculo para Estágio</option>
            <option value="Atestado de Grade e Horários">Atestado de Grade e Horários</option>
          </select>
        </div>

        <div class="campo-atestado">
          <label for="atestado-finalidade">Finalidade da Emissão *</label>
          <select id="atestado-finalidade">
            <option value="Comprovação de Vínculo / Empresa">Comprovação de Vínculo / Empresa</option>
            <option value="Estágio Supervisionado">Estágio Supervisionado</option>
            <option value="Transporte Estudantil / Passe Livre">Transporte Estudantil / Passe Livre</option>
            <option value="Plano de Saúde / Órgão Público">Plano de Saúde / Órgão Público</option>
            <option value="Outros Fins">Outros Fins</option>
          </select>
        </div>

        <div class="campo-atestado">
          <label for="atestado-observacoes">Observações Adicionais (Opcional)</label>
          <textarea
            id="atestado-observacoes"
            rows="2"
            placeholder="Ex.: Solicito inclusão do turno das atividades práticas."
          ></textarea>
        </div>
      </div>

      <!-- ETAPA 2: PRÉ-VISUALIZAÇÃO -->
      <div id="atestado-etapa-2" class="corpo-modal-atestado" hidden>
        <div id="container-previa-atestado"></div>
      </div>

      <!-- ETAPA 3: CONFIRMAÇÃO -->
      <div id="atestado-etapa-3" class="corpo-modal-atestado" hidden>
        <div class="confirmacao-atestado">
          <div class="icone-sucesso-atestado">
            <i class="fa-solid fa-check" aria-hidden="true"></i>
          </div>
          <h3>Atestado Emitido com Sucesso!</h3>
          <p>Seu documento foi autenticado digitalmente pela Secretaria Acadêmica e está pronto para download ou impressão.</p>
          <div class="resumo-protocolo-atestado" id="resumo-emissao-atestado"></div>
        </div>
      </div>

      <footer id="atestado-rodape-1" class="rodape-modal-atestado">
        <button type="button" class="botao-atestado neutro" onclick="fecharModalEmitirAtestado()">Cancelar</button>
        <button type="button" class="botao-atestado primario" onclick="gerarPrevisualizacaoAtestado()">
          <span>Gerar Pré-visualização</span>
          <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </button>
      </footer>

      <footer id="atestado-rodape-2" class="rodape-modal-atestado" hidden>
        <button type="button" class="botao-atestado neutro" onclick="alternarEtapaAtestado(1)">
          <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
          <span>Editar Dados</span>
        </button>
        <button type="button" class="botao-atestado primario" onclick="confirmarEmissaoAtestado()">
          <i class="fa-solid fa-stamp" aria-hidden="true"></i>
          <span>Emitir Atestado Oficial</span>
        </button>
      </footer>

      <footer id="atestado-rodape-3" class="rodape-modal-atestado" hidden>
        <button type="button" class="botao-atestado neutro" onclick="reiniciarFluxoAtestado()">
          <i class="fa-solid fa-plus" aria-hidden="true"></i>
          <span>Novo Atestado</span>
        </button>
        <button type="button" class="botao-atestado secundario" onclick="imprimirAtestadoPdf()">
          <i class="fa-solid fa-print" aria-hidden="true"></i>
          <span>Imprimir / PDF</span>
        </button>
        <button type="button" class="botao-atestado primario" onclick="baixarComprovanteAtestado()">
          <i class="fa-solid fa-download" aria-hidden="true"></i>
          <span>Baixar Comprovante</span>
        </button>
      </footer>
    </div>
  `;

  modal.addEventListener("click", function (evento) {
    if (evento.target === modal) {
      fecharModalEmitirAtestado();
    }
  });

  document.body.appendChild(modal);
  return modal;
}

function reiniciarFluxoAtestado() {
  dadosUltimoAtestado = null;

  const campoObservacoes = document.getElementById("atestado-observacoes");
  const containerPrevia = document.getElementById("container-previa-atestado");
  const protocoloResumo = document.getElementById("resumo-emissao-atestado");

  if (campoObservacoes) campoObservacoes.value = "";
  if (containerPrevia) containerPrevia.innerHTML = "";
  if (protocoloResumo) protocoloResumo.innerHTML = "";

  alternarEtapaAtestado(1);
}

function abrirModalEmitirAtestado() {
  const modal = garantirModalEmitirAtestado();
  reiniciarFluxoAtestado();
  if (typeof modal.showModal === "function") {
    modal.showModal();
  }
}

function fecharModalEmitirAtestado() {
  const modal = document.getElementById("modal-emitir-atestado");
  if (modal && modal.open) {
    modal.close();
  }
}

window.abrirModalEmitirAtestado = abrirModalEmitirAtestado;
window.fecharModalEmitirAtestado = fecharModalEmitirAtestado;
window.reiniciarFluxoAtestado = reiniciarFluxoAtestado;
window.gerarPrevisualizacaoAtestado = gerarPrevisualizacaoAtestado;
window.confirmarEmissaoAtestado = confirmarEmissaoAtestado;
window.alternarEtapaAtestado = alternarEtapaAtestado;
window.baixarComprovanteAtestado = baixarComprovanteAtestado;
window.imprimirAtestadoPdf = imprimirAtestadoPdf;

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

async function inicializarLayoutPadrao(sessao) {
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
    aplicarLayoutNaPagina(htmlRemoto, conteudoPagina, sessao);
  } catch (erro) {
    aplicarLayoutNaPagina(HTML_LAYOUT_PADRAO, conteudoPagina, sessao);
  }

  garantirModalEmitirAtestado();
}

envolverPortalAutenticado(inicializarLayoutPadrao);
