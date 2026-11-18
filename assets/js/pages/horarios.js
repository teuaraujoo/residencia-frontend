/* ==========================================================================
   PORTAL DO ALUNO - MÓDULO DE HORÁRIOS (horarios.js)
   ========================================================================== */

// 1. DADOS COMPLETOS DOS HORÁRIOS
const scheduleData = [
  {
    timeStart: "07:00",
    timeEnd: "07:50",
    period: "1º Horário",
    classes: {
      segunda: {
        title: "Cálculo Numérico",
        modality: "Teórica",
        status: "a-seguir",
        statusText: "A seguir",
        prof: "Prof. Carlos Silva",
        room: "Sala 05 – Bloco B",
        code: "calculo"
      },
      terca: {
        title: "Banco de Dados",
        modality: "Teórica",
        prof: "Profa. Renata Lima",
        room: "Sala 03 – Bloco B",
        code: "banco-dados"
      },
      quarta: {
        title: "Engenharia de Software",
        modality: "Teórica",
        status: "alterada",
        statusText: "Alterada",
        prof: "Prof. Marcos Mendes",
        room: "Sala 14 – Bloco C",
        note: "Sala alterada: aula remanejada da Sala 08 para a Sala 14.",
        code: "engenharia"
      },
      quinta: {
        title: "Redes de Computadores",
        modality: "Teórica",
        prof: "Prof. Daniel Torres",
        room: "Sala 02 – Bloco A",
        code: "redes"
      },
      sexta: {
        title: "Cálculo Numérico",
        modality: "Teórica",
        status: "cancelada",
        statusText: "Cancelada",
        prof: "Prof. Carlos Silva",
        note: "Aula cancelada devido à participação do docente em banca examinadora.",
        code: "calculo"
      }
    }
  },
  {
    timeStart: "07:50",
    timeEnd: "08:40",
    period: "2º Horário",
    classes: {
      segunda: {
        title: "Cálculo Numérico",
        modality: "Teórica",
        status: "em-andamento",
        statusText: "Em andamento",
        prof: "Prof. Carlos Silva",
        room: "Sala 05 – Bloco B",
        code: "calculo"
      },
      terca: {
        title: "Banco de Dados",
        modality: "Laboratório",
        prof: "Profa. Renata Lima",
        room: "Laboratório 3 – Info",
        code: "banco-dados"
      },
      quarta: {
        title: "Engenharia de Software",
        modality: "Teórica",
        prof: "Prof. Marcos Mendes",
        room: "Sala 14 – Bloco C",
        code: "engenharia"
      },
      quinta: {
        title: "Redes de Computadores",
        modality: "Laboratório",
        prof: "Prof. Daniel Torres",
        room: "Laboratório 1 – Redes",
        code: "redes"
      },
      sexta: {
        title: "Banco de Dados",
        modality: "Projeto",
        prof: "Profa. Renata Lima",
        room: "Sala 05 – Bloco B",
        code: "banco-dados"
      }
    }
  },
  {
    isBreak: true,
    time: "08:40 – 09:00",
    label: "Intervalo • 20 min"
  },
  {
    timeStart: "09:00",
    timeEnd: "09:50",
    period: "3º Horário",
    classes: {
      segunda: {
        title: "Engenharia de Software",
        modality: "Teórica",
        prof: "Prof. Marcos Mendes",
        room: "Sala 08 – Bloco B",
        code: "engenharia"
      },
      terca: {
        title: "Redes de Computadores",
        modality: "Teórica",
        prof: "Prof. Daniel Torres",
        room: "Sala 02 – Bloco A",
        code: "redes"
      },
      quarta: {
        title: "Banco de Dados",
        modality: "Laboratório",
        status: "alterada",
        statusText: "Alterada",
        prof: "Profa. Renata Lima",
        room: "Laboratório 3 – Info",
        note: "Novo horário aplicado para reposição de carga horária.",
        code: "banco-dados"
      },
      quinta: {
        title: "Cálculo Numérico",
        modality: "Teórica",
        prof: "Prof. Carlos Silva",
        room: "Sala 05 – Bloco B",
        code: "calculo"
      },
      sexta: {
        title: "Engenharia de Software",
        modality: "Laboratório",
        prof: "Prof. Marcos Mendes",
        room: "Lab 4 – Desenvolvimento",
        code: "engenharia"
      }
    }
  },
  {
    timeStart: "09:50",
    timeEnd: "10:40",
    period: "4º Horário",
    classes: {
      segunda: {
        title: "Engenharia de Software",
        modality: "Teórica",
        prof: "Prof. Marcos Mendes",
        room: "Sala 08 – Bloco B",
        code: "engenharia"
      },
      terca: {
        title: "Redes de Computadores",
        modality: "Teórica",
        prof: "Prof. Daniel Torres",
        room: "Sala 02 – Bloco A",
        code: "redes"
      },
      quarta: {
        title: "Banco de Dados",
        modality: "Laboratório",
        prof: "Profa. Renata Lima",
        room: "Laboratório 3 – Info",
        code: "banco-dados"
      },
      quinta: {
        title: "Cálculo Numérico",
        modality: "Teórica",
        status: "cancelada",
        statusText: "Cancelada",
        prof: "Prof. Carlos Silva",
        note: "Aula cancelada por motivo de atestado médico docente.",
        code: "calculo"
      },
      sexta: {
        title: "Engenharia de Software",
        modality: "Laboratório",
        prof: "Prof. Marcos Mendes",
        room: "Lab 4 – Desenvolvimento",
        code: "engenharia"
      }
    }
  },
  {
    timeStart: "10:40",
    timeEnd: "11:30",
    period: "5º Horário",
    classes: {
      segunda: {
        title: "Tutoria / Mentoria",
        modality: "Orientação",
        prof: "Coordenação ES",
        room: "Sala de Reuniões 01",
        code: "tutoria"
      },
      terca: {
        isDashed: true,
        icon: "fa-regular fa-bookmark",
        title: "Horário livre",
        note: "Biblioteca Central aberta"
      },
      quarta: {
        title: "Redes de Computadores",
        modality: "Prática",
        prof: "Prof. Daniel Torres",
        room: "Lab 1 – Redes",
        code: "redes"
      },
      quinta: {
        title: "Banco de Dados",
        modality: "Teórica",
        prof: "Profa. Renata Lima",
        room: "Sala 03 – Bloco B",
        code: "banco-dados"
      },
      sexta: {
        isDashed: true,
        icon: "fa-regular fa-house",
        title: "Fim de expediente",
        note: "Bom fim de semana!"
      }
    }
  }
];

// Mapeamento exclusivo dos 4 status da legenda
const statusConfig = {
  "em-andamento": { badge: "badge-green", card: "card-green" },
  "a-seguir":     { badge: "badge-blue",  card: "card-next" },
  "alterada":     { badge: "badge-orange", card: "card-orange" },
  "cancelada":    { badge: "badge-red",   card: "card-red" }
};

const allDays = ["segunda", "terca", "quarta", "quinta", "sexta"];
const dayLabels = {
  segunda: "Segunda",
  terca: "Terça",
  quarta: "Quarta",
  quinta: "Quinta",
  sexta: "Sexta"
};

let lastFocusedElement = null;

function getTodayKey() {
  const dayMap = { 1: "segunda", 2: "terca", 3: "quarta", 4: "quinta", 5: "sexta" };
  return dayMap[new Date().getDay()] || null;
}

// 2. RENDERIZAÇÃO DINÂMICA DA TABELA
function renderSchedule(dayFilter = "all", disciplineFilter = "all") {
  const tbody = document.getElementById("schedule-body");
  const theadRow = document.querySelector(".schedule-table thead tr");

  if (!tbody || !theadRow) return;

  const todayKey = getTodayKey();
  const activeDays = dayFilter === "all" ? allDays : [dayFilter];

  // Cabeçalho da tabela em sentence case com destaque para o dia atual
  theadRow.innerHTML = `
    <th scope="col" class="col-time">Horário</th>
    ${activeDays
      .map(day => {
        const isToday = day === todayKey;
        return `<th scope="col" class="${isToday ? "is-today" : ""}">
          ${dayLabels[day]}${isToday ? '<span class="today-badge">Hoje</span>' : ""}
        </th>`;
      })
      .join("")}
  `;

  let visibleItemsCount = 0;

  // Montagem das linhas da grade
  const rowsHTML = scheduleData
    .map((row, rowIndex) => {
      if (row.isBreak) {
        return `
          <tr class="row-break">
            <td class="cell-time"><strong>${row.time}</strong></td>
            <td colspan="${activeDays.length}" class="cell-break-content">
              <i class="fa-solid fa-mug-hot" aria-hidden="true"></i> ${row.label}
            </td>
          </tr>`;
      }

      const cellsHTML = activeDays
        .map(day => {
          const isTodayClass = day === todayKey ? 'class="col-today"' : "";
          const item = row.classes ? row.classes[day] : null;

          if (!item) return `<td ${isTodayClass}></td>`;

          if (item.isDashed) {
            if (disciplineFilter !== "all") return `<td ${isTodayClass}></td>`;
            visibleItemsCount++;
            return `
              <td ${isTodayClass}>
                <div class="dashed-box">
                  <i class="${item.icon}" aria-hidden="true"></i>
                  <span>${item.title}</span>
                  <small>${item.note}</small>
                </div>
              </td>`;
          }

          if (disciplineFilter !== "all" && item.code !== disciplineFilter) {
            return `<td ${isTodayClass}></td>`;
          }

          visibleItemsCount++;
          const statusStyle = item.status ? statusConfig[item.status] : null;
          const cardClass = statusStyle ? statusStyle.card : "";
          const roomLabel = item.room || "Aula cancelada";
          const ariaDescription = `${item.title}, ${dayLabels[day]}, ${row.timeStart} às ${row.timeEnd}, ${roomLabel}${item.statusText ? `, status: ${item.statusText}` : ""}`;

          return `
            <td ${isTodayClass}>
              <article
                class="subject-card ${cardClass}"
                data-row="${rowIndex}"
                data-day="${day}"
                role="button"
                tabindex="0"
                aria-label="${ariaDescription}"
              >
                <div class="card-top">
                  <span class="card-modality">${item.modality || ""}</span>
                  ${
                    statusStyle
                      ? `<span class="badge-status ${statusStyle.badge}">${item.statusText}</span>`
                      : ""
                  }
                </div>
                <h4>${item.title}</h4>
                <span class="card-room">
                  <i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${roomLabel}
                </span>
              </article>
            </td>`;
        })
        .join("");

      return `
        <tr>
          <td class="cell-time">
            <strong>${row.timeStart}</strong>
            <span>${row.timeEnd}</span>
            <small>${row.period}</small>
          </td>
          ${cellsHTML}
        </tr>`;
    })
    .join("");

  // Estado vazio caso a combinação de filtros não tenha aulas
  if (visibleItemsCount === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="${activeDays.length + 1}" class="empty-schedule-cell">
          <div class="empty-schedule-state" role="status">
            <i class="fa-regular fa-calendar-xmark" aria-hidden="true"></i>
            <strong>Nenhuma aula encontrada</strong>
            <p>Não há aulas desta disciplina programadas para o dia selecionado.</p>
            <button type="button" class="btn-action-ghost" id="btn-empty-reset">
              Mostrar todas as aulas
            </button>
          </div>
        </td>
      </tr>`;
    return;
  }

  tbody.innerHTML = rowsHTML;
}

// 3. CONTROLE E ACESSIBILIDADE DO MODAL DE DETALHES
function openClassModal(rowIndex, day, triggerEl = null) {
  const row = scheduleData[rowIndex];
  const item = row?.classes?.[day];
  const modal = document.getElementById("class-modal");
  const btnClose = document.getElementById("btn-close-modal");

  if (!item || !modal) return;

  lastFocusedElement = triggerEl || document.activeElement;

  const statusEl = document.getElementById("modal-class-status");
  const titleEl = document.getElementById("modal-class-title");
  const typeEl = document.getElementById("modal-class-type");
  const timeEl = document.getElementById("modal-class-time");
  const profEl = document.getElementById("modal-class-prof");
  const roomEl = document.getElementById("modal-class-room");
  const noteWrapper = document.getElementById("modal-note-wrapper");
  const noteEl = document.getElementById("modal-class-note");

  const statusStyle = item.status ? statusConfig[item.status] : null;

  if (statusStyle) {
    statusEl.className = `badge-status ${statusStyle.badge}`;
    statusEl.textContent = item.statusText;
    statusEl.hidden = false;
  } else {
    statusEl.hidden = true;
  }

  titleEl.textContent = item.title;
  typeEl.textContent = `${item.modality || "Aula"} • ${dayLabels[day]}`;
  timeEl.textContent = `${row.timeStart} – ${row.timeEnd} (${row.period})`;
  profEl.textContent = item.prof || "Não informado";
  roomEl.textContent = item.room || "Não aplicável (Aula cancelada)";

  if (item.note) {
    noteEl.textContent = item.note;
    noteWrapper.hidden = false;
  } else {
    noteWrapper.hidden = true;
  }

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  if (btnClose) btnClose.focus();
}

function closeClassModal() {
  const modal = document.getElementById("class-modal");
  if (!modal || modal.hidden) return;

  modal.hidden = true;
  document.body.style.overflow = "";

  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

// 4. INICIALIZAÇÃO E EVENTOS
document.addEventListener("DOMContentLoaded", () => {
  renderSchedule();

  const dayTabs = document.querySelectorAll("#day-tabs .tab-btn");
  const disciplineSelect = document.getElementById("filter-discipline");
  const btnReset = document.getElementById("btn-reset-filters");
  const scheduleBody = document.getElementById("schedule-body");
  const modal = document.getElementById("class-modal");
  const btnCloseModal = document.getElementById("btn-close-modal");

  let currentDay = "all";
  let currentDiscipline = "all";

  function resetAllFilters() {
    currentDay = "all";
    currentDiscipline = "all";
    if (disciplineSelect) disciplineSelect.value = "all";
    dayTabs.forEach((btn, index) => {
      const isDefault = index === 0;
      btn.classList.toggle("active", isDefault);
      btn.setAttribute("aria-pressed", String(isDefault));
    });
    renderSchedule("all", "all");
  }

  dayTabs.forEach(btn => {
    btn.addEventListener("click", () => {
      dayTabs.forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      currentDay = btn.dataset.day;
      renderSchedule(currentDay, currentDiscipline);
    });
  });

  if (disciplineSelect) {
    disciplineSelect.addEventListener("change", e => {
      currentDiscipline = e.target.value;
      renderSchedule(currentDay, currentDiscipline);
    });
  }

  if (btnReset) {
    btnReset.addEventListener("click", resetAllFilters);
  }

  // Delegação de eventos na tabela (cards de aula e botão de estado vazio)
  if (scheduleBody) {
    scheduleBody.addEventListener("click", e => {
      if (e.target.closest("#btn-empty-reset")) {
        resetAllFilters();
        return;
      }

      const card = e.target.closest(".subject-card");
      if (card) {
        openClassModal(Number(card.dataset.row), card.dataset.day, card);
      }
    });

    scheduleBody.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest(".subject-card");
        if (card) {
          e.preventDefault();
          openClassModal(Number(card.dataset.row), card.dataset.day, card);
        }
      }
    });
  }

  // Fechamento e retenção de foco no modal
  if (btnCloseModal) {
    btnCloseModal.addEventListener("click", closeClassModal);
  }

  if (modal) {
    modal.addEventListener("click", e => {
      if (e.target === modal) closeClassModal();
    });

    modal.addEventListener("keydown", e => {
      if (e.key === "Tab") {
        const focusable = modal.querySelectorAll(
          'button:not([hidden]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeClassModal();
    }
  });
});