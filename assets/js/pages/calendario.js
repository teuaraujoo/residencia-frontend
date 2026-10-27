const eventos = [
  { dia: 3,  tipo: "aula",     titulo: "Aula de Arquitetura de Software",       horario: "19:00 - 21:00", local: "Sala 102" },
  { dia: 6,  tipo: "trabalho", titulo: "Entrega do Trabalho Prático 1",          horario: "23:59",         local: "AVA" },
  { dia: 10, tipo: "trabalho", titulo: "Lista de Exercícios 3",                  horario: "23:59",         local: "AVA" },
  { dia: 13, tipo: "prova",    titulo: "Prova Oficial 1: Redes",                 horario: "10:00 - 12:00", local: "Sala 201 Bloco B" },
  { dia: 18, tipo: "prova",    titulo: "Prova Bimestral de Engenharia de Software", horario: "08:00 - 10:00", local: "Sala 102 - Bloco Central" },
  { dia: 18, tipo: "aula",     titulo: "Reunião de Alinhamento do TCC",          horario: "14:00 - 15:00", local: "Sala Virtual Meet" },
  { dia: 20, tipo: "prova",    titulo: "Prova Oficial 2: Cálculo Numérico",      horario: "10:00",         local: "Sala 204 Bloco B" },
  { dia: 23, tipo: "trabalho", titulo: "Entrega do Trabalho Prático 2: Banco de Dados", horario: "23:59",  local: "AVA" },
  { dia: 25, tipo: "trabalho", titulo: "Apresentação de Seminário de Redes",     horario: "08:30",         local: "Auditório 2" },
  { dia: 26, tipo: "aula",     titulo: "Reunião Geral com a Coordenação",        horario: "16:00",         local: "Auditório Central" },
  { dia: 30, tipo: "trabalho", titulo: "Banca Prévia de TCC",                    horario: "14:00",         local: "Sala de Reuniões 03" }
];


let diaSelecionado = 18;

function desenharCalendario() {
  const calendario = document.getElementById("calendario");
  calendario.innerHTML = ""

  // Títulos dos dias da semana
  const semana = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];
  for (let i = 0; i < semana.length; i++) {
    calendario.innerHTML += `<div class="titulo-semana">${semana[i]}</div>`;
  }

  // Em que dia da semana começa novembro? (0 = domingo)
  const primeiroDia = new Date(2026, 10, 1).getDay();

  // Espaços vazios antes do dia 1
  for (let i = 0; i < primeiroDia; i++) {
    calendario.innerHTML += "<div></div>";
  }

  // Um botão para cada dia (novembro tem 30 dias)
  for (let dia = 1; dia <= 30; dia++) {
    // pontinhos coloridos dos eventos desse dia
    let pontos = "";
    for (let i = 0; i < eventos.length; i++) {
      if (eventos[i].dia === dia) {
        pontos += `<span class="ponto ${eventos[i].tipo}"></span>`;
      }
    }

    // se for o dia clicado, adiciona a classe "selecionado"
    let classe = "dia";
    if (dia === diaSelecionado) {
      classe += " selecionado";
    }

    calendario.innerHTML += `
      <button class="${classe}" onclick="clicarNoDia(${dia})">
        ${dia}<br>${pontos}
      </button>`;
  }
}

// 4) MOSTRA OS EVENTOS DO DIA CLICADO
function mostrarEventosDoDia() {
  document.getElementById("titulo-dia").textContent =
    "Compromissos do dia " + diaSelecionado + " de Novembro";

  const area = document.getElementById("eventos-dia");
  area.innerHTML = "";

  let achou = false;
  for (let i = 0; i < eventos.length; i++) {
    const e = eventos[i];
    if (e.dia === diaSelecionado) {
      achou = true;
      area.innerHTML += `
        <div class="evento ${e.tipo}">
          <strong>${e.titulo}</strong><br>
          <small>🕒 ${e.horario} &nbsp; 📍 ${e.local}</small>
        </div>`;
    }
  }

  if (!achou) {
    area.innerHTML = "<p>Nenhum compromisso neste dia.</p>";
  }
}

// 5) MOSTRA OS PRÓXIMOS 5 COMPROMISSOS (depois do dia clicado)
function mostrarProximos() {
  const area = document.getElementById("proximos");
  area.innerHTML = "";

  let contador = 0;
  for (let i = 0; i < eventos.length; i++) {
    const e = eventos[i];
    if (e.dia > diaSelecionado && contador < 5) {
      area.innerHTML += `
        <div class="evento ${e.tipo}">
          <small>${e.dia}/11</small><br>
          <strong>${e.titulo}</strong><br>
          <small>🕒 ${e.horario} • ${e.local}</small>
        </div>`;
      contador++;
    }
  }
}

// 6) EXECUTADA QUANDO O USUÁRIO CLICA EM UM DIA
function clicarNoDia(dia) {
  diaSelecionado = dia;
  atualizarTela();
}

// 7) ATUALIZA TUDO DE UMA VEZ
function atualizarTela() {
  desenharCalendario();
  mostrarEventosDoDia();
  mostrarProximos();
}

// 8) QUANDO A PÁGINA ABRE, DESENHA A TELA
atualizarTela();
