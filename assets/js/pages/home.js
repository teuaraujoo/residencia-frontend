// Comportamentos específicos da tela de Home (Painel Geral do Aluno).

const NOMES_DIAS_SEMANA_COMPLETOS = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado"
];

const NOMES_DOS_MESES = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro"
];

// 1. CONFIGURA A SAUDAÇÃO DINÂMICA DO ALUNO
function configurarSaudacaoAluno() {
  const elementoSaudacao = document.getElementById("texto-saudacao-usuario");
  const elementoData = document.getElementById("texto-data-hoje");

  const agora = new Date();
  const hora = agora.getHours();
  let saudacao = "Olá";

  if (hora >= 5 && hora < 12) {
    saudacao = "Bom dia";
  } else if (hora >= 12 && hora < 18) {
    saudacao = "Boa tarde";
  } else {
    saudacao = "Boa noite";
  }

  if (elementoSaudacao) {
    elementoSaudacao.textContent = `${saudacao}, Lucas!`;
  }

  if (elementoData) {
    const diaSemana = NOMES_DIAS_SEMANA_COMPLETOS[agora.getDay()];
    const dia = agora.getDate();
    const mes = NOMES_DOS_MESES[agora.getMonth()];
    const ano = agora.getFullYear();
    elementoData.textContent = `${diaSemana}, ${dia} de ${mes} de ${ano}`;
  }
}

// 2. ANIMA AS BARRAS DE RENDIMENTO POR DISCIPLINA
function animarBarrasRendimento() {
  const barras = document.querySelectorAll(".barra-progresso-materia");
  barras.forEach(function (barra) {
    const larguraAlvo = barra.getAttribute("data-largura") || "0%";
    barra.style.width = "0%";
    setTimeout(function () {
      barra.style.width = larguraAlvo;
    }, 150);
  });
}

// 3. AÇÃO DE SIMULAÇÃO DE ACESSO AO AMBIENTE VIRTUAL (AVA)
function abrirAmbienteVirtual(evento) {
  if (evento) evento.preventDefault();
  alert("Redirecionando para o Ambiente Virtual de Aprendizagem (AVA Moodle)...");
}

// 4. INICIALIZAÇÃO DA PÁGINA HOME
function inicializarHome() {
  configurarSaudacaoAluno();
  animarBarrasRendimento();
}

document.addEventListener("DOMContentLoaded", inicializarHome);
