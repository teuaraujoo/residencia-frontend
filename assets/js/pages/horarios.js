/* ==========================================================================
   PORTAL DO ALUNO - MÓDULO DE HORÁRIOS (main.js)
   ========================================================================== */

// 1. DADOS COMPLETOS DOS HORÁRIOS
const scheduleData = [
  {
    timeStart: "07:00",
    timeEnd: "07:50",
    period: "1º HORÁRIO",
    classes: {
      segunda: { title: "Cálculo Numérico", status: "a-seguir", statusText: "A SEGUIR", prof: "Prof. Carlos Silva", room: "Sala 05 – Bloco B", code: "calculo" },
      terca:   { title: "Banco de Dados", status: "teorica", statusText: "TEÓRICA", prof: "Profa. Renata Lima", room: "Sala 03 – Bloco B", code: "banco-dados" },
      quarta:  { title: "Engenharia de Software", status: "alterada", statusText: "SALA ALTERADA", prof: "Prof. Marcos Mendes", room: "Sala 14 (Bloco C)", note: "Remanejado da Sala 08", code: "engenharia" },
      quinta:  { title: "Redes de Computadores", status: "teorica", statusText: "TEÓRICA", prof: "Prof. Daniel Torres", room: "Sala 02 – Bloco A", code: "redes" },
      sexta:   { title: "Cálculo Numérico", status: "cancelada", statusText: "CANCELADA", prof: "Prof. Carlos Silva", note: "Participação em Banca Examinadora", code: "calculo" }
    }
  },
  {
    timeStart: "07:50",
    timeEnd: "08:40",
    period: "2º HORÁRIO",
    classes: {
      segunda: { title: "Cálculo Numérico", status: "em-andamento", statusText: "EM ANDAMENTO", prof: "Prof. Carlos Silva", room: "Sala 05 – Bloco B", code: "calculo" },
      terca:   { title: "Banco de Dados", status: "purple", statusText: "LABORATÓRIO", prof: "Profa. Renata Lima", room: "Laboratório 3 – Info", code: "banco-dados" },
      quarta:  { title: "Engenharia de Software", status: "teorica", statusText: "TEÓRICA", prof: "Prof. Marcos Mendes", room: "Sala 14 – Bloco C", code: "engenharia" },
      quinta:  { title: "Redes de Computadores", status: "purple", statusText: "LABORATÓRIO", prof: "Prof. Daniel Torres", room: "Laboratório 1 – Redes", code: "redes" },
      sexta:   { title: "Banco de Dados", status: "light-blue", statusText: "PROJETO", prof: "Profa. Renata Lima", room: "Sala 05 – Bloco B", code: "banco-dados" }
    }
  },
  {
    isBreak: true,
    time: "08:40 – 09:00",
    label: "INTERVALO • RECREIO • CONVIVÊNCIA UNIVERSITÁRIA (20 MIN)"
  },
  {
    timeStart: "09:00",
    timeEnd: "09:50",
    period: "3º HORÁRIO",
    classes: {
      segunda: { title: "Engenharia de Software", status: "teorica", statusText: "TEÓRICA", prof: "Prof. Marcos Mendes", room: "Sala 08 – Bloco B", code: "engenharia" },
      terca:   { title: "Redes de Computadores", status: "teorica", statusText: "TEÓRICA", prof: "Prof. Daniel Torres", room: "Sala 02 – Bloco A", code: "redes" },
      quarta:  { title: "Banco de Dados", status: "alterada", statusText: "NOVO HORÁRIO", prof: "Profa. Renata Lima", room: "Lab 3 • Reposição de Carga", code: "banco-dados" },
      quinta:  { title: "Cálculo Numérico", status: "teorica", statusText: "TEÓRICA", prof: "Prof. Carlos Silva", room: "Sala 05 – Bloco B", code: "calculo" },
      sexta:   { title: "Engenharia de Software", status: "purple", statusText: "LABORATÓRIO", prof: "Prof. Marcos Mendes", room: "Lab 4 – Desenvolvimento", code: "engenharia" }
    }
  },
  {
    timeStart: "09:50",
    timeEnd: "10:40",
    period: "4º HORÁRIO",
    classes: {
      segunda: { title: "Engenharia de Software", status: "teorica", statusText: "TEÓRICA", prof: "Prof. Marcos Mendes", room: "Sala 08 – Bloco B", code: "engenharia" },
      terca:   { title: "Redes de Computadores", status: "teorica", statusText: "TEÓRICA", prof: "Prof. Daniel Torres", room: "Sala 02 – Bloco A", code: "redes" },
      quarta:  { title: "Banco de Dados", status: "purple", statusText: "LABORATÓRIO", prof: "Profa. Renata Lima", room: "Laboratório 3 – Info", code: "banco-dados" },
      quinta:  { title: "Cálculo Numérico", status: "cancelada", statusText: "CANCELADA", prof: "Prof. Carlos Silva", note: "Atestado Médico Docente", code: "calculo" },
      sexta:   { title: "Engenharia de Software", status: "purple", statusText: "LABORATÓRIO", prof: "Prof. Marcos Mendes", room: "Lab 4 – Desenvolvimento", code: "engenharia" }
    }
  },
  {
    timeStart: "10:40",
    timeEnd: "11:30",
    period: "5º HORÁRIO",
    classes: {
      segunda: { title: "Tutoria / Mentoria", status: "info", statusText: "ORIENTAÇÃO", prof: "Coordenação ES", room: "Sala de Reuniões 01", code: "tutoria" },
      terca:   { isDashed: true, icon: "fa-regular fa-bookmark", title: "Horário Livre / Estudo", note: "Biblioteca Central aberta" },
      quarta:  { title: "Redes de Computadores", status: "info", statusText: "PRÁTICA", prof: "Prof. Daniel Torres", room: "Lab 1 – Redes", code: "redes" },
      quinta:  { title: "Banco de Dados", status: "teorica", statusText: "TEÓRICA", prof: "Profa. Renata Lima", room: "Sala 03 – Bloco B", code: "banco-dados" },
      sexta:   { isDashed: true, icon: "fa-regular fa-house", title: "Fim de Expediente Letivo", note: "Bom fim de semana!" }
    }
  }
];

const badgeClasses = {
  "a-seguir": "badge-blue",
  "em-andamento": "badge-green",
  "alterada": "badge-orange",
  "cancelada": "badge-red",
  "teorica": "badge-gray",
  "purple": "badge-purple",
  "light-blue": "badge-light-blue",
  "info": "badge-info"
};

const cardClasses = {
  "a-seguir": "card-next",
  "em-andamento": "card-green",
  "alterada": "card-orange",
  "cancelada": "card-red"
};

const allDays = ["segunda", "terca", "quarta", "quinta", "sexta"];
const dayLabels = {
  segunda: "SEGUNDA",
  terca: "TERÇA",
  quarta: "QUARTA",
  quinta: "QUINTA",
  sexta: "SEXTA"
};

// 2. RENDERIZAÇÃO DINÂMICA (HEADER + BODY)
function renderSchedule(dayFilter = "all", disciplineFilter = "all") {
  const tbody = document.getElementById("schedule-body");
  const theadRow = document.querySelector(".schedule-table thead tr");
  
  if (!tbody || !theadRow) return;

  // Filtra os dias ativos
  const activeDays = (dayFilter === "all") ? allDays : [dayFilter];

  // Atualiza o <thead> com os dias selecionados
  theadRow.innerHTML = `
    <th class="col-time">HORÁRIO</th>
    ${activeDays.map(day => `<th>${dayLabels[day]}</th>`).join('')}
  `;

  // Renderiza o <tbody>
  tbody.innerHTML = scheduleData.map(row => {
    // Linha de Intervalo
    if (row.isBreak) {
      return `
        <tr class="row-break">
          <td class="cell-time"><strong>${row.time}</strong></td>
          <td colspan="${activeDays.length}" class="cell-break-content">
            <i class="fa-solid fa-utensils"></i> ${row.label} <i class="fa-solid fa-utensils"></i>
          </td>
        </tr>`;
    }

    // Células de Aulas
    const cellsHTML = activeDays.map(day => {
      const item = row.classes ? row.classes[day] : null;
      if (!item) return `<td></td>`;

      // Células Tracejadas (Livre/Fim de expediente)
      if (item.isDashed) {
        if (disciplineFilter !== "all") return `<td></td>`;
        return `
          <td>
            <div class="dashed-box">
              <i class="${item.icon}"></i>
              <span>${item.title}</span>
              <small>${item.note}</small>
            </div>
          </td>`;
      }

      // Filtro por disciplina
      if (disciplineFilter !== "all" && item.code !== disciplineFilter) {
        return `<td></td>`;
      }

      const badgeClass = badgeClasses[item.status] || "badge-gray";
      const cardClass = cardClasses[item.status] || "";

      return `
        <td>
          <div class="subject-card ${cardClass}">
            <div class="card-top">
              <h4>${item.title}</h4>
              <span class="badge-status ${badgeClass}">${item.statusText}</span>
            </div>
            <span class="meta-item"><i class="fa-regular fa-user"></i> ${item.prof}</span>
            ${item.room ? `<span class="meta-item"><i class="fa-solid fa-location-dot"></i> ${item.room}</span>` : ''}
            ${item.note ? `<span class="note-item">${item.note}</span>` : ''}
          </div>
        </td>`;
    }).join('');

    return `
      <tr>
        <td class="cell-time">
          <strong>${row.timeStart}</strong>
          <span>${row.timeEnd}</span>
          <small>${row.period}</small>
        </td>
        ${cellsHTML}
      </tr>`;
  }).join('');
}

// 3. EVENTOS
document.addEventListener("DOMContentLoaded", () => {
  renderSchedule();

  const dayTabs = document.querySelectorAll("#day-tabs .tab-btn");
  const disciplineSelect = document.getElementById("filter-discipline");
  const btnReset = document.getElementById("btn-reset-filters");

  let currentDay = "all";
  let currentDiscipline = "all";

  dayTabs.forEach(btn => {
    btn.addEventListener("click", () => {
      dayTabs.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentDay = btn.dataset.day;
      renderSchedule(currentDay, currentDiscipline);
    });
  });

  if (disciplineSelect) {
    disciplineSelect.addEventListener("change", (e) => {
      currentDiscipline = e.target.value;
      renderSchedule(currentDay, currentDiscipline);
    });
  }

  if (btnReset) {
    btnReset.addEventListener("click", () => {
      currentDay = "all";
      currentDiscipline = "all";
      if (disciplineSelect) disciplineSelect.value = "all";
      dayTabs.forEach(b => b.classList.remove("active"));
      dayTabs[0]?.classList.add("active");
      renderSchedule("all", "all");
    });
  }

  const btnExportPdf = document.querySelector(".btn-banner-outline");
  const btnSyncCalendar = document.querySelector(".btn-banner-primary");

  if (btnExportPdf) {
    btnExportPdf.addEventListener("click", () => alert("Baixando PDF..."));
  }
  if (btnSyncCalendar) {
    btnSyncCalendar.addEventListener("click", () => alert("Sincronizando agenda..."));
  }
});