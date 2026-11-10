// Comportamentos específicos da tela de documentos.

// 1. DADOS INSTITUCIONAIS DO ALUNO
const DADOS_ALUNO = {
  nome: "Lucas Albuquerque",
  matricula: "202301489",
  curso: "Engenharia de Software",
  turma: "ES–4A",
  nivel: "Graduação - Bacharelado",
  instituicao: "Faculdade de Tecnologia e Engenharia",
  turno: "Matutino",
  nascimento: "18/03/2004",
  semestreAtual: "4º Semestre / 2026.2"
};

// 2. DADOS DE DESEMPENHO E HISTÓRICO
const HISTORICO_TRAJETORIA = [
  { ano: "2024.1", serie: "1º Semestre", media: 8.5, frequencia: 96, situacao: "Aprovado" },
  { ano: "2024.2", serie: "2º Semestre", media: 8.8, frequencia: 94, situacao: "Aprovado" },
  { ano: "2025.1", serie: "3º Semestre", media: 8.2, frequencia: 92, situacao: "Aprovado" },
  { ano: "2026.2", serie: "4º Semestre", media: 8.6, frequencia: 95, situacao: "Em curso" }
];

const DISCIPLINAS_BOLETIM = [
  { nome: "Engenharia de Software", notas: [8.5, 9.0, 8.8, 9.2], cargaHoraria: 80, presencas: 76 },
  { nome: "Banco de Dados", notas: [8.0, 8.5, 9.0, 8.2], cargaHoraria: 80, presencas: 75 },
  { nome: "Cálculo Numérico", notas: [7.5, 8.0, 7.8, 8.2], cargaHoraria: 80, presencas: 74 },
  { nome: "Redes de Computadores", notas: [8.5, 9.0, 8.7, 9.0], cargaHoraria: 80, presencas: 78 },
  { nome: "Tutoria / Mentoria", notas: [9.5, 9.5, 10.0, 9.5], cargaHoraria: 40, presencas: 40 }
];

// 3. ESTADO LOCAL DE SOLICITAÇÕES
let listaSolicitacoes = [];
let temporizadorToast = null;

// Retorna a média de um array de notas
function calcularMedia(notas) {
  const soma = notas.reduce(function (acumulador, valor) {
    return acumulador + valor;
  }, 0);
  return soma / notas.length;
}

// Retorna a data formatada no padrão brasileiro
function obterDataAtualFormatada() {
  const data = new Date();
  const dia = String(data.getDate()).padStart(2, "0");
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const ano = data.getFullYear();
  return `${dia}/${mes}/${ano}`;
}

// 4. FUNÇÕES DE EXIBIÇÃO DE TOAST
function exibirToast(mensagem, icone = "fa-circle-check") {
  const elementoToast = document.getElementById("notificacao-toast");
  const textoToast = document.getElementById("toast-texto");
  const iconeToast = document.getElementById("toast-icone");

  if (!elementoToast) return;

  textoToast.textContent = mensagem;
  iconeToast.className = `fa-solid ${icone}`;
  elementoToast.classList.add("ativo");

  if (temporizadorToast) {
    clearTimeout(temporizadorToast);
  }

  temporizadorToast = setTimeout(function () {
    elementoToast.classList.remove("ativo");
  }, 2600);
}

// Ações rápidas dos documentos
function baixarDocumentoPdf(nomeDocumento) {
  exibirToast(`Download iniciado: ${nomeDocumento}.pdf`, "fa-file-arrow-down");
}

function compartilharDocumento(nomeDocumento) {
  exibirToast(`Link de verificação do ${nomeDocumento} copiado!`, "fa-link");
}

// 5. RENDERIZADORES DE CONTEÚDO DOS DOCUMENTOS NO MODAL
function renderizarHistoricoEscolar() {
  const mediaGeralHistorico = (
    HISTORICO_TRAJETORIA.reduce(function (soma, item) {
      return soma + item.media;
    }, 0) / HISTORICO_TRAJETORIA.length
  ).toFixed(1);

  const linhasTrajetoria = HISTORICO_TRAJETORIA.map(function (item) {
    return `
      <tr>
        <td>${item.ano}</td>
        <td>${item.serie}</td>
        <td><strong>${item.media.toFixed(1)}</strong></td>
        <td>${item.frequencia}%</td>
        <td><span class="badge-status-pedido ${item.situacao === 'Aprovado' ? 'concluido' : ''}">${item.situacao}</span></td>
      </tr>
    `;
  }).join("");

  const linhasDisciplinas = DISCIPLINAS_BOLETIM.map(function (disciplina) {
    const media = calcularMedia(disciplina.notas).toFixed(1);
    return `
      <div class="linha-chave-valor">
        <span>${disciplina.nome}</span>
        <strong>${media}</strong>
      </div>
    `;
  }).join("");

  return `
    <div class="painel-dados">
      <div class="linha-chave-valor"><span>Estudante</span><strong>${DADOS_ALUNO.nome}</strong></div>
      <div class="linha-chave-valor"><span>Matrícula</span><strong>${DADOS_ALUNO.matricula}</strong></div>
      <div class="linha-chave-valor"><span>Curso</span><strong>${DADOS_ALUNO.curso} (${DADOS_ALUNO.semestreAtual})</strong></div>
      <div class="linha-chave-valor"><span>Instituição</span><strong>${DADOS_ALUNO.instituicao}</strong></div>
    </div>

    <div class="secao-titulo" style="margin-top: 1rem;">
      <h2><i class="fa-solid fa-graduation-cap"></i> Trajetória Semestral</h2>
    </div>
    <div class="tabela-container">
      <table class="tabela-modal">
        <thead>
          <tr>
            <th>Período</th>
            <th>Módulo</th>
            <th>Média</th>
            <th>Freq.</th>
            <th>Situação</th>
          </tr>
        </thead>
        <tbody>
          ${linhasTrajetoria}
        </tbody>
      </table>
    </div>

    <div class="secao-titulo" style="margin-top: 1rem;">
      <h2><i class="fa-solid fa-book"></i> Médias por Disciplina Cursada</h2>
    </div>
    <div class="painel-dados">
      ${linhasDisciplinas}
    </div>
  `;
}

function renderizarDeclaracaoMatricula() {
  const dataHoje = obterDataAtualFormatada();

  return `
    <div class="papel-timbrado">
      <div class="cabecalho-institucional">
        <i class="fa-solid fa-building-columns"></i>
        <h4>${DADOS_ALUNO.instituicao}</h4>
        <span>Secretaria de Registro e Controle Acadêmico</span>
      </div>

      <h3 class="titulo-documento-oficial">Declaração de Matrícula Regular</h3>

      <p class="texto-declaracao">
        Declaramos para os devidos fins de direito que o(a) acadêmico(a) <b>${DADOS_ALUNO.nome}</b>,
        nascido(a) em <b>${DADOS_ALUNO.nascimento}</b>, portador(a) da matrícula institucional nº <b>${DADOS_ALUNO.matricula}</b>,
        encontra-se regularmente matriculado(a) no <b>${DADOS_ALUNO.semestreAtual}</b> do curso de
        <b>${DADOS_ALUNO.curso}</b> (${DADOS_ALUNO.nivel}), turma <b>${DADOS_ALUNO.turma}</b>, turno <b>${DADOS_ALUNO.turno}</b>,
        neste estabelecimento de ensino superior.
      </p>

      <p class="texto-declaracao">
        Por ser a expressão da verdade, firmamos a presente declaração sob a chancela digital da instituição,
        válida em todo o território nacional.
      </p>

      <div class="assinatura-documento">
        <strong>Secretaria Geral de Assuntos Acadêmicos</strong>
        <span>Documento assinado digitalmente nos termos da ICP-Brasil • Emitido em ${dataHoje}</span>
        <br><small>Código de Validação Digital: SEC-MAT-${DADOS_ALUNO.matricula}-2026</small>
      </div>
    </div>
  `;
}

function renderizarBoletimEscolar() {
  const mediaGeral = (
    DISCIPLINAS_BOLETIM.reduce(function (soma, d) {
      return soma + calcularMedia(d.notas);
    }, 0) / DISCIPLINAS_BOLETIM.length
  ).toFixed(1);

  const linhasNotas = DISCIPLINAS_BOLETIM.map(function (d) {
    const med = calcularMedia(d.notas).toFixed(1);
    return `
      <tr>
        <td><strong>${d.nome}</strong></td>
        <td>${d.notas[0].toFixed(1)}</td>
        <td>${d.notas[1].toFixed(1)}</td>
        <td>${d.notas[2].toFixed(1)}</td>
        <td>${d.notas[3].toFixed(1)}</td>
        <td><strong style="color: ${med >= 7 ? '#047857' : '#b91c1c'};">${med}</strong></td>
      </tr>
    `;
  }).join("");

  const barrasDesempenho = DISCIPLINAS_BOLETIM.map(function (d) {
    const med = calcularMedia(d.notas);
    const porcentagem = Math.min(100, (med / 10) * 100);
    return `
      <div class="item-barra">
        <div class="topo-barra">
          <span>${d.nome}</span>
          <strong>${med.toFixed(1)} / 10.0</strong>
        </div>
        <div class="trilho-barra">
          <div class="preenchimento-barra ${med >= 7 ? 'verde' : 'vermelho'}" style="width: ${porcentagem}%"></div>
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="grade-estatisticas-modal">
      <div class="card-estatistica-modal">
        <strong>${mediaGeral}</strong>
        <span>Coeficiente de Rendimento (CR)</span>
      </div>
      <div class="card-estatistica-modal" style="background-color: #d1fae5; border-color: #a7f3d0;">
        <strong style="color: #047857;">Aprovado</strong>
        <span>Situação Acadêmica do Semestre</span>
      </div>
    </div>

    <div class="secao-titulo" style="margin-top: 1rem;">
      <h2><i class="fa-solid fa-table-list"></i> Desempenho por Avaliação Bimestral</h2>
    </div>
    <div class="tabela-container">
      <table class="tabela-modal">
        <thead>
          <tr>
            <th>Disciplina</th>
            <th>1º Bim</th>
            <th>2º Bim</th>
            <th>3º Bim</th>
            <th>4º Bim</th>
            <th>Média</th>
          </tr>
        </thead>
        <tbody>
          ${linhasNotas}
        </tbody>
      </table>
    </div>

    <div class="secao-titulo" style="margin-top: 1rem;">
      <h2><i class="fa-solid fa-chart-simple"></i> Aproveitamento Curricular</h2>
    </div>
    <div class="painel-dados">
      ${barrasDesempenho}
    </div>
  `;
}

function renderizarAtestadoFrequencia() {
  const dataHoje = obterDataAtualFormatada();
  const totalCarga = DISCIPLINAS_BOLETIM.reduce(function (soma, d) {
    return soma + d.cargaHoraria;
  }, 0);
  const totalPresencas = DISCIPLINAS_BOLETIM.reduce(function (soma, d) {
    return soma + d.presencas;
  }, 0);
  const percentualGlobal = ((totalPresencas / totalCarga) * 100).toFixed(1);
  const totalFaltasHoras = totalCarga - totalPresencas;

  const barrasFrequencia = DISCIPLINAS_BOLETIM.map(function (d) {
    const pc = ((d.presencas / d.cargaHoraria) * 100).toFixed(0);
    return `
      <div class="item-barra">
        <div class="topo-barra">
          <span>${d.nome} (${d.presencas}h / ${d.cargaHoraria}h)</span>
          <strong style="color: ${pc >= 75 ? '#047857' : '#b91c1c'};">${pc}%</strong>
        </div>
        <div class="trilho-barra">
          <div class="preenchimento-barra ${pc >= 75 ? 'verde' : 'vermelho'}" style="width: ${pc}%"></div>
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="grade-estatisticas-modal">
      <div class="card-estatistica-modal">
        <strong>${percentualGlobal}%</strong>
        <span>Frequência Global Acumulada</span>
      </div>
      <div class="card-estatistica-modal" style="background-color: #fef3c7; border-color: #fde68a;">
        <strong style="color: #b45309;">${totalFaltasHoras}h</strong>
        <span>Horas de Falta no Ano</span>
      </div>
    </div>

    <div class="secao-titulo" style="margin-top: 1rem;">
      <h2><i class="fa-solid fa-user-check"></i> Frequência por Componente Curricular</h2>
    </div>
    <div class="painel-dados">
      ${barrasFrequencia}
      <small style="color: var(--text-muted); display: block; margin-top: 0.5rem;">
        * O regimento institucional exige no mínimo 75% de presenças para aprovação.
      </small>
    </div>

    <div class="papel-timbrado" style="margin-top: 1rem;">
      <h3 class="titulo-documento-oficial" style="font-size: 1rem;">Atestado de Presença e Assiduidade</h3>
      <p class="texto-declaracao">
        Atestamos que <b>${DADOS_ALUNO.nome}</b>, matrícula <b>${DADOS_ALUNO.matricula}</b>, turma <b>${DADOS_ALUNO.turma}</b>,
        apresenta índice de frequência de <b>${percentualGlobal}%</b> no ano letivo vigente até ${dataHoje}, estando em conformidade
        com as diretrizes regimentais do curso.
      </p>
      <div class="assinatura-documento">
        <strong>Coordenação do Curso de Engenharia de Software</strong>
        <span>Autenticado digitalmente em ${dataHoje}</span>
      </div>
    </div>
  `;
}

function renderizarDetalhesPedido(pedido) {
  return `
    <div class="painel-dados">
      <div class="linha-chave-valor"><span>Protocolo</span><strong>${pedido.protocolo}</strong></div>
      <div class="linha-chave-valor"><span>Documento Solicitado</span><strong>${pedido.tipo}</strong></div>
      <div class="linha-chave-valor"><span>Finalidade</span><strong>${pedido.finalidade}</strong></div>
      <div class="linha-chave-valor"><span>Forma de Retirada</span><strong>${pedido.retirada}</strong></div>
      <div class="linha-chave-valor"><span>Data do Requerimento</span><strong>${pedido.data}</strong></div>
      <div class="linha-chave-valor">
        <span>Status</span>
        <span class="badge-status-pedido">${pedido.status}</span>
      </div>
    </div>

    ${pedido.observacao ? `
      <div class="secao-titulo" style="margin-top: 1rem;">
        <h2><i class="fa-regular fa-comment"></i> Observações Enviadas</h2>
      </div>
      <div class="painel-dados">
        <p style="font-size: 0.82rem; color: var(--text-body); font-style: italic;">"${pedido.observacao}"</p>
      </div>
    ` : ''}

    <div class="painel-dados" style="margin-top: 1rem; background-color: var(--primary-light); border-color: var(--primary-border);">
      <p style="font-size: 0.8rem; color: var(--text-body);">
        <i class="fa-solid fa-clock-rotate-left" style="color: var(--primary); margin-right: 0.35rem;"></i>
        <strong>Prazo estimado:</strong> 3 dias úteis. Você receberá uma notificação no portal quando o documento estiver disponível para download.
      </p>
    </div>
  `;
}

// 6. CONTROLE DO MODAL DE VISUALIZAÇÃO DE DOCUMENTO
function abrirVisualizadorDocumento(tipoDocumento) {
  const modal = document.getElementById("modal-documento");
  const tituloModal = document.getElementById("modal-titulo-documento");
  const corpoModal = document.getElementById("modal-corpo-documento");
  const botaoBaixar = document.getElementById("modal-botao-baixar");
  const botaoCompartilhar = document.getElementById("modal-botao-compartilhar");

  let titulo = "";
  let conteudoHtml = "";

  if (tipoDocumento === "historico") {
    titulo = "Histórico Escolar";
    conteudoHtml = renderizarHistoricoEscolar();
  } else if (tipoDocumento === "declaracao") {
    titulo = "Declaração de Matrícula";
    conteudoHtml = renderizarDeclaracaoMatricula();
  } else if (tipoDocumento === "boletim") {
    titulo = "Boletim Acadêmico";
    conteudoHtml = renderizarBoletimEscolar();
  } else if (tipoDocumento === "frequencia") {
    titulo = "Atestado de Frequência";
    conteudoHtml = renderizarAtestadoFrequencia();
  } else if (tipoDocumento.startsWith("solicitacao-")) {
    const idPedido = tipoDocumento.replace("solicitacao-", "");
    const pedido = listaSolicitacoes.find(function (p) {
      return p.id === idPedido;
    });

    if (pedido) {
      titulo = `Solicitação: ${pedido.tipo}`;
      conteudoHtml = renderizarDetalhesPedido(pedido);
    }
  }

  tituloModal.textContent = titulo;
  corpoModal.innerHTML = conteudoHtml;

  // Vincula as ações do rodapé do modal
  botaoBaixar.onclick = function () {
    baixarDocumentoPdf(titulo);
  };
  botaoCompartilhar.onclick = function () {
    compartilharDocumento(titulo);
  };

  modal.showModal();
}

function fecharVisualizadorDocumento() {
  const modal = document.getElementById("modal-documento");
  if (modal) {
    modal.close();
  }
}

// 7. CONTROLE DO MODAL DE NOVO DOCUMENTO (SOLICITAÇÃO)
function abrirModalNovoDocumento() {
  const modal = document.getElementById("modal-novo-documento");
  if (modal) {
    modal.showModal();
  }
}

function fecharModalNovoDocumento() {
  const modal = document.getElementById("modal-novo-documento");
  if (modal) {
    modal.close();
  }
}

// Fechamento de modais ao clicar no backdrop
function fecharModalAoClicarFora(evento, idModal) {
  const modal = document.getElementById(idModal);
  if (evento.target === modal) {
    modal.close();
  }
}

// 8. CRIAÇÃO DE NOVA SOLICITAÇÃO
function solicitarNovoDocumento(evento) {
  evento.preventDefault();

  const seletorTipo = document.getElementById("tipo-documento-solicitacao");
  const seletorFinalidade = document.getElementById("finalidade-solicitacao");
  const campoObservacao = document.getElementById("observacao-solicitacao");
  const seletorRetirada = document.getElementById("retirada-solicitacao");

  const novoPedido = {
    id: "sol-" + Date.now(),
    protocolo: "REQ-" + Math.floor(100000 + Math.random() * 900000),
    tipo: seletorTipo.value,
    finalidade: seletorFinalidade.value,
    observacao: campoObservacao.value.trim(),
    retirada: seletorRetirada.value,
    data: obterDataAtualFormatada(),
    status: "Solicitado · Em análise"
  };

  listaSolicitacoes.unshift(novoPedido);
  atualizarListaSolicitacoes();
  fecharModalNovoDocumento();

  // Limpa o formulário
  campoObservacao.value = "";
  seletorTipo.selectedIndex = 0;
  seletorFinalidade.selectedIndex = 0;
  seletorRetirada.selectedIndex = 0;

  exibirToast("Solicitação enviada com sucesso! Protocolo: " + novoPedido.protocolo, "fa-circle-check");
}

function atualizarListaSolicitacoes() {
  const container = document.getElementById("container-solicitacoes");
  const contadorResumo = document.getElementById("contador-solicitacoes-resumo");

  if (contadorResumo) {
    contadorResumo.textContent = String(listaSolicitacoes.length).padStart(2, "0");
  }

  if (!container) return;

  if (listaSolicitacoes.length === 0) {
    container.innerHTML = `
      <div class="sem-pedidos">
        <i class="fa-regular fa-folder-open"></i>
        <p>Você ainda não possui solicitações de documentos em andamento.</p>
      </div>
    `;
    return;
  }

  const itensHtml = listaSolicitacoes.map(function (pedido) {
    return `
      <div class="item-pedido">
        <div class="info-pedido-esquerda">
          <div class="icone-pedido"><i class="fa-solid fa-file-signature"></i></div>
          <div class="detalhes-texto-pedido">
            <h4>${pedido.tipo}</h4>
            <span>Protocolo: <b>${pedido.protocolo}</b> • Solicitado em ${pedido.data} • Retirada: ${pedido.retirada}</span>
          </div>
        </div>
        <div class="acoes-documento">
          <span class="badge-status-pedido"><i class="fa-solid fa-clock"></i> ${pedido.status}</span>
          <button type="button" class="botao-acao visualizar" onclick="abrirVisualizadorDocumento('solicitacao-${pedido.id}')">
            <i class="fa-regular fa-eye"></i> Detalhes
          </button>
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = `<div class="lista-pedidos">${itensHtml}</div>`;
}

// 9. FILTRAGEM E BUSCA DE DOCUMENTOS
function filtrarDocumentos() {
  const termo = document.getElementById("campo-busca").value.toLowerCase().trim();
  const categoria = document.getElementById("filtro-categoria").value;
  const cartoes = document.querySelectorAll(".cartao-documento");

  let visiveis = 0;

  cartoes.forEach(function (cartao) {
    const texto = cartao.textContent.toLowerCase();
    const categoriaCartao = cartao.dataset.categoria || "";

    const bateTexto = !termo || texto.includes(termo);
    const bateCategoria = categoria === "todas" || categoriaCartao === categoria;

    if (bateTexto && bateCategoria) {
      cartao.style.display = "";
      visiveis++;
    } else {
      cartao.style.display = "none";
    }
  });

  const contador = document.getElementById("contador-documentos-listados");
  if (contador) {
    contador.textContent = `${visiveis} documento${visiveis === 1 ? '' : 's'} encontrado${visiveis === 1 ? '' : 's'}`;
  }
}

function limparFiltros() {
  const campoBusca = document.getElementById("campo-busca");
  const filtroCategoria = document.getElementById("filtro-categoria");

  if (campoBusca) campoBusca.value = "";
  if (filtroCategoria) filtroCategoria.value = "todas";

  filtrarDocumentos();
}

// Inicializa a lista de solicitações ao carregar
document.addEventListener("DOMContentLoaded", function () {
  atualizarListaSolicitacoes();
});
