// Comportamentos específicos da tela de calendário.
// Suporte a todos os meses com navegação dinâmica e compromissos acadêmicos.

const NOMES_DOS_MESES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro"
];

const NOMES_DIAS_SEMANA_ABREV = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];

// Base de compromissos acadêmicos distribuídos pelos meses do semestre 2026/2 e 2027/1
const LISTA_DE_EVENTOS = [
  // AGOSTO / 2026 (mes: 7)
  {
    ano: 2026,
    mes: 7,
    dia: 3,
    tipo: "evento",
    titulo: "Início do Semestre Letivo 2026/2",
    horario: "08:00",
    local: "Auditório Central"
  },
  {
    ano: 2026,
    mes: 7,
    dia: 14,
    tipo: "atividade",
    titulo: "Nivelamento em Algoritmos e Estruturas",
    horario: "23:59",
    local: "AVA"
  },
  {
    ano: 2026,
    mes: 7,
    dia: 28,
    tipo: "evento",
    titulo: "Reunião de Acolhimento e Alinhamento da Residência",
    horario: "14:00",
    local: "Auditório 2"
  },

  // SETEMBRO / 2026 (mes: 8)
  {
    ano: 2026,
    mes: 8,
    dia: 14,
    tipo: "prova",
    titulo: "Prova Oficial 1: Engenharia de Requisitos",
    horario: "10:00 - 12:00",
    local: "Sala 305 Bloco B"
  },
  {
    ano: 2026,
    mes: 8,
    dia: 22,
    tipo: "atividade",
    titulo: "Entrega do Diagrama de Entidade-Relacionamento",
    horario: "23:59",
    local: "AVA"
  },
  {
    ano: 2026,
    mes: 8,
    dia: 25,
    tipo: "atividade",
    titulo: "Lista de Exercícios 01: Álgebra Linear",
    horario: "23:59",
    local: "AVA"
  },

  // OUTUBRO / 2026 (mes: 9)
  {
    ano: 2026,
    mes: 9,
    dia: 9,
    tipo: "prova",
    titulo: "Prova Oficial 1: Banco de Dados",
    horario: "10:00 - 12:00",
    local: "Laboratório 04"
  },
  {
    ano: 2026,
    mes: 9,
    dia: 16,
    tipo: "prova",
    titulo: "Prova Oficial 1: Cálculo Numérico",
    horario: "10:00 - 12:00",
    local: "Sala 204 Bloco B"
  },
  {
    ano: 2026,
    mes: 9,
    dia: 21,
    tipo: "evento",
    titulo: "Workshop de Metodologias Ágeis",
    horario: "14:00 - 18:00",
    local: "Auditório 1"
  },
  {
    ano: 2026,
    mes: 9,
    dia: 30,
    tipo: "atividade",
    titulo: "Entrega da Sprint 1: Projeto de Software",
    horario: "23:59",
    local: "AVA"
  },

  // NOVEMBRO / 2026 (mes: 10 - Mês de Referência)
  {
    ano: 2026,
    mes: 10,
    dia: 3,
    tipo: "evento",
    titulo: "Aula de Arquitetura de Software",
    horario: "19:00 - 21:00",
    local: "Sala 102"
  },
  {
    ano: 2026,
    mes: 10,
    dia: 6,
    tipo: "atividade",
    titulo: "Entrega do Trabalho Prático 1",
    horario: "23:59",
    local: "AVA"
  },
  {
    ano: 2026,
    mes: 10,
    dia: 10,
    tipo: "atividade",
    titulo: "Lista de Exercícios 3",
    horario: "23:59",
    local: "AVA"
  },
  {
    ano: 2026,
    mes: 10,
    dia: 13,
    tipo: "prova",
    titulo: "Prova Oficial 1: Redes",
    horario: "10:00 - 12:00",
    local: "Sala 201 Bloco B"
  },
  {
    ano: 2026,
    mes: 10,
    dia: 18,
    tipo: "prova",
    titulo: "Prova de Engenharia de Requisitos",
    horario: "10:00",
    local: "Sala 305 Bloco B"
  },
  {
    ano: 2026,
    mes: 10,
    dia: 18,
    tipo: "evento",
    titulo: "Plantão de dúvidas com a Coordenação",
    horario: "15:00",
    local: "Sala da Coordenação"
  },
  {
    ano: 2026,
    mes: 10,
    dia: 20,
    tipo: "prova",
    titulo: "Prova Oficial 2: Cálculo Numérico",
    horario: "10:00",
    local: "Sala 204 Bloco B"
  },
  {
    ano: 2026,
    mes: 10,
    dia: 23,
    tipo: "atividade",
    titulo: "Entrega do Trabalho Prático 2: Banco de Dados",
    horario: "23:59",
    local: "AVA"
  },
  {
    ano: 2026,
    mes: 10,
    dia: 25,
    tipo: "atividade",
    titulo: "Apresentação de Seminário de Redes",
    horario: "08:30",
    local: "Auditório 2"
  },
  {
    ano: 2026,
    mes: 10,
    dia: 26,
    tipo: "evento",
    titulo: "Reunião Geral com a Coordenação",
    horario: "16:00",
    local: "Auditório Central"
  },
  {
    ano: 2026,
    mes: 10,
    dia: 30,
    tipo: "atividade",
    titulo: "Banca Prévia de TCC",
    horario: "14:00",
    local: "Sala de Reuniões 03"
  },

  // DEZEMBRO / 2026 (mes: 11)
  {
    ano: 2026,
    mes: 11,
    dia: 4,
    tipo: "prova",
    titulo: "Prova Oficial 2: Redes de Computadores",
    horario: "10:00 - 12:00",
    local: "Sala 201 Bloco B"
  },
  {
    ano: 2026,
    mes: 11,
    dia: 9,
    tipo: "prova",
    titulo: "Prova Oficial 2: Engenharia de Requisitos",
    horario: "10:00 - 12:00",
    local: "Sala 305 Bloco B"
  },
  {
    ano: 2026,
    mes: 11,
    dia: 14,
    tipo: "prova",
    titulo: "Avaliação Substitutiva / 2ª Chamada",
    horario: "09:00 - 12:00",
    local: "Auditório 1"
  },
  {
    ano: 2026,
    mes: 11,
    dia: 18,
    tipo: "prova",
    titulo: "Exame Final de Disciplinas Teóricas",
    horario: "10:00",
    local: "Bloco Central"
  },
  {
    ano: 2026,
    mes: 11,
    dia: 22,
    tipo: "evento",
    titulo: "Fechamento do Semestre Letivo 2026/2",
    horario: "18:00",
    local: "Portal Acadêmico"
  },

  // JANEIRO / 2027 (mes: 0)
  {
    ano: 2027,
    mes: 0,
    dia: 15,
    tipo: "evento",
    titulo: "Abertura de Matrícula para o Semestre 2027/1",
    horario: "08:00",
    local: "Portal do Aluno"
  },
  {
    ano: 2027,
    mes: 0,
    dia: 27,
    tipo: "evento",
    titulo: "Divulgação do Quadro de Horários 2027/1",
    horario: "14:00",
    local: "Secretaria Virtual"
  }
];

// Estado atual do calendário (inicialmente Novembro de 2026, dia 18)
const ANO_REFERENCIA = 2026;
const MES_REFERENCIA = 10;
const DIA_REFERENCIA = 18;

let anoAtual = ANO_REFERENCIA;
let mesAtual = MES_REFERENCIA; // Novembro (0 a 11)
let diaSelecionado = DIA_REFERENCIA;
let filtroTipoAtivo = "todos";

function obterEventosFiltrados() {
  if (filtroTipoAtivo === "todos") {
    return LISTA_DE_EVENTOS;
  }
  return LISTA_DE_EVENTOS.filter(function (evento) {
    return evento.tipo === filtroTipoAtivo;
  });
}

// 1. ATUALIZA O CABEÇALHO DO MÊS E ANO
function atualizarCabecalhoMes() {
  const elementoNomeMes = document.getElementById("nome-mes-atual");
  const elementoAno = document.getElementById("ano-atual");

  if (elementoNomeMes) {
    elementoNomeMes.textContent = NOMES_DOS_MESES[mesAtual];
  }

  if (elementoAno) {
    elementoAno.textContent = anoAtual;
  }
}

// 2. DESENHA A GRADE MENSAL DINÂMICA
function desenharGradeCalendario() {
  const elementoGrade = document.getElementById("grade-calendario");
  if (!elementoGrade) return;

  elementoGrade.innerHTML = "";

  // Descobre o primeiro dia da semana do mês atual (0 = Dom, 1 = Seg, ...)
  const primeiroDiaSemana = new Date(anoAtual, mesAtual, 1).getDay();

  // Quantidade total de dias no mês atual
  const totalDiasNoMes = new Date(anoAtual, mesAtual + 1, 0).getDate();

  // Garante que o dia selecionado exista no novo mês
  if (diaSelecionado > totalDiasNoMes) {
    diaSelecionado = totalDiasNoMes;
  } else if (diaSelecionado < 1) {
    diaSelecionado = 1;
  }

  // Preenchimento de espaços vazios antes do dia 1
  for (let i = 0; i < primeiroDiaSemana; i++) {
    const espacoVazio = document.createElement("div");
    espacoVazio.className = "espaco-vazio-dia";
    elementoGrade.appendChild(espacoVazio);
  }

  // Renderiza cada dia do mês
  for (let dia = 1; dia <= totalDiasNoMes; dia++) {
    const botaoDia = document.createElement("button");
    botaoDia.type = "button";
    botaoDia.className = "botao-dia";
    botaoDia.setAttribute(
      "aria-label",
      `Dia ${dia} de ${NOMES_DOS_MESES[mesAtual].toLowerCase()} de ${anoAtual}`
    );

    if (dia === diaSelecionado) {
      botaoDia.classList.add("dia-selecionado");
      botaoDia.setAttribute("aria-current", "date");
    }

    if (anoAtual === ANO_REFERENCIA && mesAtual === MES_REFERENCIA && dia === DIA_REFERENCIA) {
      botaoDia.classList.add("dia-hoje");
    }

    // Filtra eventos deste dia específico conforme categoria ativa
    const eventosDoDia = obterEventosFiltrados().filter(function (evento) {
      return evento.ano === anoAtual && evento.mes === mesAtual && evento.dia === dia;
    });

    let pontosHtml = "";
    if (eventosDoDia.length > 0) {
      pontosHtml = '<div class="pontos-dia">';
      eventosDoDia.forEach(function (evento) {
        pontosHtml += `<span class="ponto-evento ${evento.tipo}"></span>`;
      });
      pontosHtml += "</div>";
    }

    botaoDia.innerHTML = `
      <span class="numero-dia">${dia}</span>
      ${pontosHtml}
    `;

    botaoDia.onclick = function () {
      selecionarDia(dia);
    };

    elementoGrade.appendChild(botaoDia);
  }
}

// 3. EXIBE OS COMPROMISSOS DO DIA SELECIONADO
function mostrarCompromissosDoDia() {
  const rotuloData = document.getElementById("texto-data-selecionada");
  const container = document.getElementById("container-eventos-dia");

  if (rotuloData) {
    rotuloData.textContent = `${diaSelecionado} de ${NOMES_DOS_MESES[mesAtual].toLowerCase()}`;
  }

  if (!container) return;

  const eventosDoDia = obterEventosFiltrados().filter(function (evento) {
    return evento.ano === anoAtual && evento.mes === mesAtual && evento.dia === diaSelecionado;
  });

  if (eventosDoDia.length === 0) {
    container.innerHTML = `
      <div class="vazio-mensagem">
        Nenhum compromisso acadêmico agendado para este dia.
      </div>
    `;
    return;
  }

  const itensHtml = eventosDoDia.map(function (evento) {
    return `
      <article class="item-compromisso-dia ${evento.tipo}">
        <h3 class="titulo-compromisso">${evento.titulo}</h3>
        <div class="meta-compromisso">
          <span class="hora-item">${evento.horario}</span>
          <span class="local-item">${evento.local}</span>
        </div>
      </article>
    `;
  }).join("");

  container.innerHTML = itensHtml;
}

// 4. EXIBE OS PRÓXIMOS COMPROMISSOS (COLUNA DA DIREITA)
function mostrarProximosCompromissos() {
  const container = document.getElementById("container-proximos-compromissos");
  if (!container) return;

  const dataAtualReferencia = new Date(anoAtual, mesAtual, diaSelecionado);

  const eventosBase = obterEventosFiltrados();

  // Filtra todos os eventos a partir da data atual selecionada em ordem cronológica
  let proximos = eventosBase.filter(function (evento) {
    const dataEvento = new Date(evento.ano, evento.mes, evento.dia);
    return dataEvento > dataAtualReferencia;
  }).sort(function (a, b) {
    return new Date(a.ano, a.mes, a.dia) - new Date(b.ano, b.mes, b.dia);
  });

  // Se não houver eventos futuros a partir dessa data, busca os eventos posteriores no ano ou gerais
  if (proximos.length === 0) {
    proximos = eventosBase.filter(function (evento) {
      return evento.ano === anoAtual && evento.mes === mesAtual;
    });
  }

  if (proximos.length === 0) {
    container.innerHTML = `
      <div class="vazio-mensagem">
        Não há outros compromissos futuros registrados a partir desta data.
      </div>
    `;
    return;
  }

  // Limita para os próximos 6 compromissos para manter a interface harmoniosa
  const itensParaExibir = proximos.slice(0, 6);

  const itensHtml = itensParaExibir.map(function (evento) {
    const dataObj = new Date(evento.ano, evento.mes, evento.dia);
    const diaSemanaTexto = NOMES_DIAS_SEMANA_ABREV[dataObj.getDay()];
    const diaFormatado = String(evento.dia).padStart(2, "0");
    const mesFormatado = String(evento.mes + 1).padStart(2, "0");

    return `
      <button
        type="button"
        class="item-proximo ${evento.tipo}"
        onclick="selecionarDataCompleta(${evento.ano}, ${evento.mes}, ${evento.dia})"
        title="Clique para ir até este dia no calendário"
      >
        <span class="data-proximo">${diaSemanaTexto}, ${diaFormatado}/${mesFormatado}</span>
        <h3 class="titulo-compromisso">${evento.titulo}</h3>
        <div class="meta-compromisso">
          <span class="hora-item">${evento.horario}</span>
          <span class="local-item">${evento.local}</span>
        </div>
      </button>
    `;
  }).join("");

  container.innerHTML = itensHtml;
}

// 5. AÇÃO DE SELEÇÃO DE DIA NO MÊS ATUAL
function selecionarDia(dia) {
  diaSelecionado = dia;
  desenharGradeCalendario();
  mostrarCompromissosDoDia();
  mostrarProximosCompromissos();
}

// 6. NAVEGAÇÃO E SELEÇÃO DE DATA COMPLETA (AO CLICAR NOS PRÓXIMOS COMPROMISSOS)
function selecionarDataCompleta(ano, mes, dia) {
  anoAtual = ano;
  mesAtual = mes;
  diaSelecionado = dia;
  atualizarInterfaceCalendario();
}

// 7. NAVEGAÇÃO ENTRE MESES COM AS SETAS (< e >)
function mudarMes(direcao) {
  mesAtual += direcao;

  if (mesAtual < 0) {
    mesAtual = 11;
    anoAtual--;
  } else if (mesAtual > 11) {
    mesAtual = 0;
    anoAtual++;
  }

  // Verifica se no novo mês existe algum compromisso para focar nele; caso contrário, foca no dia 1
  const primeiroEventoDoMes = obterEventosFiltrados().find(function (evento) {
    return evento.ano === anoAtual && evento.mes === mesAtual;
  });

  if (primeiroEventoDoMes) {
    diaSelecionado = primeiroEventoDoMes.dia;
  } else {
    diaSelecionado = 1;
  }

  atualizarInterfaceCalendario();
}

function irParaDataReferencia() {
  anoAtual = ANO_REFERENCIA;
  mesAtual = MES_REFERENCIA;
  diaSelecionado = DIA_REFERENCIA;
  atualizarInterfaceCalendario();
}

function filtrarPorTipoEvento(tipo) {
  filtroTipoAtivo = tipo || "todos";
  document.querySelectorAll(".filtro-legenda").forEach(function (botao) {
    botao.classList.toggle("ativo", botao.dataset.tipo === filtroTipoAtivo);
  });
  atualizarInterfaceCalendario();
}

// 8. ATUALIZAÇÃO GERAL DA TELA
function atualizarInterfaceCalendario() {
  atualizarCabecalhoMes();
  desenharGradeCalendario();
  mostrarCompromissosDoDia();
  mostrarProximosCompromissos();
}

// 9. INICIALIZAÇÃO DA PÁGINA
function inicializarCalendario() {
  atualizarInterfaceCalendario();
}

document.addEventListener("DOMContentLoaded", inicializarCalendario);
