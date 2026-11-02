// Comportamentos específicos da tela de atividades.

const LISTA_DE_ATIVIDADES = [
  {
    status: "PENDENTE",
    cor: "amarelo",
    codigo: "• Cód. BD401-T01",
    titulo: "Trabalho de Banco de Dados – Modelagem e Consultas Avançadas em SQL",
    disciplina: "Banco de Dados (BD401)",
    professor: "Profa. Renata Lima",
    prazo: "12/09/2026 às 23:59",
    pontuacao: "10,0",
    orientacoes:
      "Desenvolver o esquema relacional completo para um sistema de gestão hospitalar na 3FN, incluindo script DDL de criação de tabelas, constraints de chave estrangeira e no mínimo 10 consultas com JOINs complexos, agrupamento GROUP BY e subqueries.",
    anexo1: "especificacao_projeto_bd.pdf",
    anexo2: "dataset_exemplo.sql",
    observacao: "\"Lembrem-se de justificar as escolhas de indexação no relatório técnico.\"",
    historico: "Histórico: Nenhuma versão enviada até o momento."
  },
  {
    status: "• ATRASADA",
    cor: "vermelho",
    codigo: "• Cód. CN204-E03",
    titulo: "Lista de Exercícios 03 – Integrais Duplas e Métodos de Quadratura",
    disciplina: "Cálculo Numérico (CN204)",
    professor: "Prof. Carlos Silva",
    prazo: "05/09/2026 às 23:59",
    pontuacao: "5,0",
    orientacoes:
      "Resolver as 12 questões práticas de integração numérica utilizando os métodos dos Trapézios e de Simpson. Anexar a memória de cálculo completa em PDF e os scripts auxiliares utilizados na verificação.",
    anexo1: "lista_03_integrais_duplas.pdf",
    anexo2: "tabela_pesos_quadratura.pdf",
    observacao: "\"Entregas após o prazo sofrem desconto de 10% por dia de atraso conforme plano de ensino.\"",
    historico: "Histórico: Nenhuma versão enviada até o momento (Em atraso)."
  },
  {
    status: "EM BREVE",
    cor: "azul",
    codigo: "• Cód. ES402-P03",
    titulo: "Projeto Final – Sprint 3: Entrega de Arquitetura e Diagramas C4",
    disciplina: "Engenharia de Software (ES402)",
    professor: "Prof. Marcos Mendes",
    prazo: "25/09/2026 às 23:59",
    pontuacao: "10,0",
    orientacoes:
      "Documentar a arquitetura do sistema desenvolvido pelo grupo utilizando o modelo C4 (Contexto, Contêineres e Componentes), além dos Requisitos Não Funcionais e protótipo navegável validado com o cliente.",
    anexo1: "template_arquitetura_sprint3.pdf",
    anexo2: "guia_diagramas_c4.pdf",
    observacao: "\"Apenas o líder do grupo precisa realizar a submissão final identificando os 4 integrantes.\"",
    historico: "Histórico: Submissão aberta até 25/09/2026."
  },
  {
    status: "EM BREVE",
    cor: "azul",
    codigo: "• Cód. RC305-S01",
    titulo: "Seminário sobre Protocolo BGP, Sistemas Autônomos e Roteamento",
    disciplina: "Redes de Computadores (RC305)",
    professor: "Prof. Daniel Torres",
    prazo: "30/09/2026 às 08:30",
    pontuacao: "8,0",
    orientacoes:
      "Preparar apresentação de 15 minutos demonstrando o funcionamento do protocolo BGP entre Sistemas Autônomos e simulação prática de rotas no laboratório de redes.",
    anexo1: "roteiro_seminario_bgp.pdf",
    anexo2: "topologia_laboratorio.zip",
    observacao: "\"Enviar os slides em formato PDF até a véspera da apresentação.\"",
    historico: "Histórico: Nenhuma versão enviada até o momento."
  },
  {
    status: "CONCLUÍDA",
    cor: "verde",
    codigo: "• Cód. TM101-A01",
    titulo: "Artigo de Revisão e Plano de Carreira em Engenharia de Software",
    disciplina: "Tutoria / Mentoria (TM101)",
    professor: "Coordenação ES",
    prazo: "Entregue em 01/09/2026 às 19:42",
    pontuacao: "9,5 / 10,0",
    orientacoes:
      "Elaborar um plano estruturado de desenvolvimento acadêmico e profissional para os próximos dois semestres, alinhando trilhas de certificação, iniciação científica e estágio supervisionado.",
    anexo1: "modelo_plano_carreira_es.pdf",
    anexo2: "guia_competencias_2026.pdf",
    observacao: "\"Excelente planejamento e clareza na definição das metas técnicas do semestre.\"",
    historico: "Histórico: Versão final enviada em 01/09/2026 • Avaliada pela Coordenação ES."
  }
];

function abrirDetalhes(indice) {
  const atividade = LISTA_DE_ATIVIDADES[indice];
  const modal = document.getElementById("modal-detalhes");
  const elementoStatus = document.getElementById("modal-status");

  elementoStatus.textContent = atividade.status;
  elementoStatus.className = "etiqueta-status " + atividade.cor;

  document.getElementById("modal-codigo").textContent = atividade.codigo;
  document.getElementById("modal-titulo").textContent = atividade.titulo;
  document.getElementById("modal-disciplina").textContent = atividade.disciplina;
  document.getElementById("modal-professor").textContent = atividade.professor;
  document.getElementById("modal-prazo").textContent = atividade.prazo;
  document.getElementById("modal-pontuacao").textContent = atividade.pontuacao;
  document.getElementById("modal-orientacoes").textContent = atividade.orientacoes;
  document.getElementById("modal-anexo-1").textContent = atividade.anexo1;
  document.getElementById("modal-anexo-2").textContent = atividade.anexo2;
  document.getElementById("modal-observacao").textContent = atividade.observacao;
  document.getElementById("modal-historico").innerHTML =
    '<i class="fa-solid fa-clock-rotate-left"></i> <span>' + atividade.historico + "</span>";

  modal.showModal();
}

function fecharDetalhes() {
  document.getElementById("modal-detalhes").close();
}

function fecharAoClicarFora(evento) {
  const modal = document.getElementById("modal-detalhes");
  if (evento.target === modal) {
    modal.close();
  }
}

function filtrarAtividades() {
  const termoBusca = document.getElementById("campo-busca").value.toLowerCase().trim();
  const disciplinaSelecionada = document.getElementById("filtro-disciplina").value;
  const statusSelecionado = document.getElementById("filtro-status").value;
  const periodoSelecionado = document.getElementById("filtro-periodo").value;
  const cartoes = document.querySelectorAll(".cartao-atividade");

  cartoes.forEach(function (cartao) {
    const textoCartao = cartao.textContent.toLowerCase();
    const bateBusca = !termoBusca || textoCartao.includes(termoBusca);
    const bateDisciplina =
      disciplinaSelecionada === "todas" || cartao.dataset.disciplina === disciplinaSelecionada;
    const bateStatus =
      statusSelecionado === "todos" || cartao.dataset.status === statusSelecionado;
    const batePeriodo =
      periodoSelecionado === "semestre" || cartao.dataset.periodo === periodoSelecionado;

    cartao.style.display = bateBusca && bateDisciplina && bateStatus && batePeriodo ? "" : "none";
  });
}

function limparFiltros() {
  document.getElementById("campo-busca").value = "";
  document.getElementById("filtro-disciplina").value = "todas";
  document.getElementById("filtro-status").value = "todos";
  document.getElementById("filtro-periodo").value = "semestre";
  filtrarAtividades();
}
