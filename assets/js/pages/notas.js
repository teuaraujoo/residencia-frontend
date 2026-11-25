// Dados de exemplo da tela de Notas e Avaliações.
const disciplinas = [
  {
    codigo: "CC401", nome: "Banco de Dados", sigla: "BD", professor: "Prof. Dr. Marcos Vinícius Silveira", turma: "Turma B · Sala Lab-04",
    media: "8,8", categoria: "aprovadas", estado: "Aprovado com louvor", mediaBimestre: "8,8", situacao: "Em andamento", minimo: "Mínimo: 5,2",
    notas1: [["Prova Parcial 1 (peso 4)", "9,0"], ["Trabalho prático SQL (peso 4)", "8,5"], ["Participação e quizzes (peso 2)", "9,0"]],
    notas2: [["Projeto de otimização NoSQL (peso 4)", "Aguardando"], ["Prova bimestral oficial (peso 6)", "23/11"]],
    lancamento: "Notas lançadas em 02/10/2026", observacao: "Todas as notas do primeiro bimestre foram lançadas."
  },
  {
    codigo: "MAT204", nome: "Cálculo Numérico", sigla: "CN", professor: "Prof. Carlos Silva", turma: "Turma A · Auditório Bloco C",
    media: "5,8", categoria: "risco", estado: "Risco de exame", mediaBimestre: "5,9", situacao: "Crítico", minimo: "Meta: 7,4",
    notas1: [["Prova P1: Interpolação (peso 5)", "5,5"], ["Lista de exercícios 03 (peso 3)", "6,0"], ["Seminário de matrizes (peso 2)", "6,5"]],
    notas2: [["Prova Oficial 2: Ajuste de Curvas (peso 6)", "20/11"], ["Exercícios finais Python/SciPy (peso 4)", "16/11"]],
    lancamento: "Notas lançadas em 28/09/2026", observacao: "Abaixo da média regimental (7,0)", risco: true
  },
  {
    codigo: "CC402", nome: "3° ano do EM", sigla: "ES", professor: "Prof. Me. Armando Silveira", turma: "Turma A · Sala 302",
    media: "9,2", categoria: "aprovadas", estado: "Excelente", mediaBimestre: "9,3", situacao: "Em andamento", minimo: "Mínimo: 4,7",
    notas1: [["Projeto final Sprint 1 (peso 6)", "9,5"], ["Testes automatizados e CI/CD (peso 4)", "9,0"]],
    notas2: [["Prova bimestral de E.S. (peso 5)", "18/11"], ["Entrega final do software (peso 5)", "25/11"]],
    lancamento: "Notas lançadas em 05/10/2026", observacao: "Desempenho de destaque"
  },
  {
    codigo: "RED301", nome: "Redes de Computadores", sigla: "RC", professor: "Prof. Daniel Torres", turma: "Turma C · Laboratório de Redes II",
    media: "7,5", categoria: "aprovadas", estado: "Média segura", mediaBimestre: "7,5", situacao: "Em andamento", minimo: "Mínimo: 6,5",
    notas1: [["Prova teórica: camada de transporte (peso 5)", "7,0"], ["Laboratório de Packet Tracer (peso 5)", "8,0"]],
    notas2: [["Configuração prática de roteadores BGP (peso 5)", "Em avaliação"], ["Avaliação final teórica (peso 5)", "21/11"]],
    lancamento: "Notas lançadas em 30/09/2026", observacao: "Acima da média institucional"
  },
  {
    codigo: "MET02", nome: "Metodologia Científica e TCC I", sigla: "MC", professor: "Prof. Ricardo Mendes", turma: "Orientação semipresencial",
    media: "9,5", categoria: "pendentes", estado: "Concluído no 1º bimestre", mediaBimestre: "9,5", situacao: "Concluída", minimo: "",
    notas1: [["Artigo de revisão bibliográfica preliminar", "9,5"]], notas2: [],
    lancamento: "Trabalho homologado pelo orientador", observacao: "Parecer favorável para avanço ao TCC II.", concluida: true
  }
];

const MEDIA_APROVACAO_DIRETA = 7.0;
const MEDIA_MINIMA_PARA_EXAME = 4.0;
const MEDIA_APROVACAO_EXAME = 5.0;

const lista = document.querySelector("#lista-disciplinas");
const campoBusca = document.querySelector("#busca-disciplina");
const botoesFiltro = document.querySelectorAll(".filtro");
const modalSimulador = document.querySelector("#modal-simulador");
const seletorDisciplinaSimulador = document.querySelector("#disciplina-simulador");
const campoMediaAtual = document.querySelector("#media-atual");
const campoNotaExame = document.querySelector("#nota-exame");
const elementoResultadoSimulador = document.querySelector("#resultado-simulador");
const elementoDicaSimulador = document.querySelector("#dica-simulador");
const modalBoletim = document.querySelector("#modal-boletim");

function converterNotaParaNumero(notaTexto) {
  const valor = Number(String(notaTexto).replace(",", "."));
  return Number.isFinite(valor) ? valor : 0;
}

function formatarNota(valor) {
  return valor.toFixed(1).replace(".", ",");
}

function limitarNota(valor) {
  if (!Number.isFinite(valor)) return 0;
  return Math.min(10, Math.max(0, valor));
}

function escaparTexto(texto) {
  const mapa = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" };
  return String(texto || "").replace(/[&<>"']/g, (caractere) => mapa[caractere]);
}

function criarLinhas(notas) {
  if (notas.length === 0) return "<p class=\"linha-nota\">Nenhuma avaliação pendente.</p>";
  return notas.map(([nome, nota]) => `
    <div class="linha-nota"><span>${nome}</span><strong>${nota}</strong></div>
  `).join("");
}

function criarDisciplina(disciplina) {
  if (disciplina.concluida) {
    return `
      <article class="disciplina">
        <header class="cabecalho-disciplina">
          <div class="identidade-disciplina">
            <span class="sigla">${disciplina.sigla}</span>
            <div><div class="nome-disciplina">${disciplina.nome}</div>
            <div class="detalhes-disciplina">${disciplina.codigo} · Disciplina concluída</div></div>
          </div>
          <div class="nota-disciplina"><small>Média consolidada</small><strong>${disciplina.media}</strong><span class="estado">${disciplina.estado}</span></div>
        </header>
        <details class="detalhes-avaliacoes"><summary>Ver notas e detalhes</summary><div class="detalhes-extra"><p>${disciplina.professor} · ${disciplina.turma}</p><div class="bimestres"><div class="bimestre"><div class="cabecalho-bimestre"><span>Trabalho concluído</span><span class="media-bimestre">Nota: ${disciplina.media}</span></div>${criarLinhas(disciplina.notas1)}<div class="rodape-bimestre"><span>${disciplina.lancamento}</span><strong>${disciplina.observacao}</strong></div></div></div></div></details>
      </article>`;
  }

  return `
    <article class="disciplina ${disciplina.risco ? "em-risco" : ""}" id="${disciplina.codigo === "MAT204" ? "calculo-numerico" : ""}">
      <header class="cabecalho-disciplina">
        <div class="identidade-disciplina">
          <span class="sigla">${disciplina.sigla}</span>
          <div><div class="nome-disciplina">${disciplina.nome}</div>
          <div class="detalhes-disciplina">${disciplina.codigo}</div></div>
        </div>
        <div class="nota-disciplina"><small>Média parcial</small><strong>${disciplina.media}</strong><span class="estado">${disciplina.estado}</span></div>
      </header>
      ${disciplina.risco ? `<div class="aviso-disciplina"><span>Você precisa de pelo menos 7,4 na Prova Oficial 2 para alcançar média semestral 7,0 e evitar o exame final.</span><button type="button" class="simular-disciplina" data-codigo="${disciplina.codigo}">Simular cenário</button></div>` : ""}
      <details class="detalhes-avaliacoes"><summary>Ver notas e detalhes</summary><div class="detalhes-extra"><p>${disciplina.professor} · ${disciplina.turma}</p><div class="bimestres">
        <section class="bimestre"><div class="cabecalho-bimestre"><span>1º bimestre · Concluído</span><span class="media-bimestre">Nota: ${disciplina.mediaBimestre}</span></div>${criarLinhas(disciplina.notas1)}<div class="rodape-bimestre"><span>${disciplina.lancamento}</span><strong>${disciplina.observacao}</strong></div></section>
        <section class="bimestre"><div class="cabecalho-bimestre"><span>2º bimestre · ${disciplina.situacao}</span><span class="media-bimestre">${disciplina.minimo}</span></div>${criarLinhas(disciplina.notas2)}<div class="rodape-bimestre"><span>Previsão de fechamento: 27/11</span><strong>Consulte o calendário acadêmico</strong></div></section>
      </div></div></details>
    </article>`;
}

function atualizarDisciplinas() {
  const filtroAtivo = document.querySelector(".filtro.ativo").dataset.filtro;
  const termo = campoBusca.value.trim().toLocaleLowerCase("pt-BR");
  const encontradas = disciplinas.filter((disciplina) => {
    const correspondeFiltro = filtroAtivo === "todas" || disciplina.categoria === filtroAtivo;
    const texto = `${disciplina.nome} ${disciplina.codigo}`.toLocaleLowerCase("pt-BR");
    return correspondeFiltro && texto.includes(termo);
  });

  lista.innerHTML = encontradas.length
    ? encontradas.map(criarDisciplina).join("")
    : "<p class=\"cartao resumo\">Nenhuma disciplina encontrada.</p>";

  document.querySelectorAll(".simular-disciplina").forEach((botao) => {
    botao.addEventListener("click", () => abrirSimulador(botao.dataset.codigo));
  });
}

// ==========================================================================
// 1. SIMULADOR DE MÉDIA FINAL
// ==========================================================================

function popularOpcoesSimulador() {
  if (!seletorDisciplinaSimulador) return;

  seletorDisciplinaSimulador.innerHTML = disciplinas.map((disciplina) => `
    <option value="${disciplina.codigo}" data-media="${converterNotaParaNumero(disciplina.media)}">
      ${disciplina.nome} (${disciplina.codigo}) — Média atual: ${disciplina.media}
    </option>
  `).join("");
}

function sincronizarMediaDaDisciplinaSelecionada() {
  if (!seletorDisciplinaSimulador || !campoMediaAtual) return;
  const opcaoSelecionada = seletorDisciplinaSimulador.options[seletorDisciplinaSimulador.selectedIndex];
  if (!opcaoSelecionada) return;

  const mediaDaDisciplina = Number(opcaoSelecionada.dataset.media || 0);
  campoMediaAtual.value = mediaDaDisciplina.toFixed(1);
  atualizarResultado();
}

function atualizarResultado() {
  if (!campoMediaAtual || !campoNotaExame || !elementoResultadoSimulador) return;

  const media = limitarNota(Number(campoMediaAtual.value));
  const exame = limitarNota(Number(campoNotaExame.value));

  elementoResultadoSimulador.classList.remove("aprovado", "reprovado");

  if (media >= MEDIA_APROVACAO_DIRETA) {
    elementoResultadoSimulador.classList.add("aprovado");
    elementoResultadoSimulador.textContent =
      `Média semestral ${formatarNota(media)} — aprovação direta garantida (dispensa exame final).`;
    if (elementoDicaSimulador) {
      elementoDicaSimulador.textContent = "Com média semestral igual ou superior a 7,0, não há necessidade de realizar o exame final.";
    }
    return;
  }

  if (media < MEDIA_MINIMA_PARA_EXAME) {
    elementoResultadoSimulador.classList.add("reprovado");
    elementoResultadoSimulador.textContent =
      `Média semestral ${formatarNota(media)} — abaixo de 4,0 (reprovação direta pelo regimento).`;
    if (elementoDicaSimulador) {
      elementoDicaSimulador.textContent = "Para ter direito ao exame final, a média semestral mínima exigida é 4,0.";
    }
    return;
  }

  const mediaFinal = (media + exame) / 2;
  const notaMinimaExame = Math.max(0, MEDIA_APROVACAO_EXAME * 2 - media);
  const aprovadoNoExame = mediaFinal >= MEDIA_APROVACAO_EXAME;

  elementoResultadoSimulador.classList.add(aprovadoNoExame ? "aprovado" : "reprovado");
  elementoResultadoSimulador.textContent = aprovadoNoExame
    ? `Média final estimada: ${formatarNota(mediaFinal)} — aprovação no exame final.`
    : `Média final estimada: ${formatarNota(mediaFinal)} — ainda abaixo de 5,0.`;

  if (elementoDicaSimulador) {
    elementoDicaSimulador.textContent =
      `Nota mínima necessária no exame final para atingir média 5,0: ${formatarNota(notaMinimaExame)}.`;
  }
}

function abrirSimulador(codigoDisciplina) {
  if (!modalSimulador) return;

  if (typeof codigoDisciplina === "string" && seletorDisciplinaSimulador) {
    seletorDisciplinaSimulador.value = codigoDisciplina;
  } else if (seletorDisciplinaSimulador && !seletorDisciplinaSimulador.value) {
    seletorDisciplinaSimulador.selectedIndex = 0;
  }

  sincronizarMediaDaDisciplinaSelecionada();
  if (typeof modalSimulador.showModal === "function") {
    modalSimulador.showModal();
  }
}

function fecharSimulador() {
  if (modalSimulador && modalSimulador.open) {
    modalSimulador.close();
  }
}

// ==========================================================================
// 2. VISUALIZAÇÃO, IMPRESSÃO EM PDF E DOWNLOAD DO BOLETIM
// ==========================================================================

function obterDadosDiscenteBoletim() {
  const sessao = typeof window.obterSessaoAutenticada === "function" ? window.obterSessaoAutenticada() : null;
  return {
    nome: sessao?.nome || "Lucas Albuquerque",
    matricula: sessao?.matricula || "202301489",
    email: sessao?.email || "lucas@email.com",
    curso: sessao?.curso || "3° ano do EM",
    periodo: sessao?.periodo || ""
  };
}

function obterDataHoraAtual() {
  const agora = new Date();
  const dia = String(agora.getDate()).padStart(2, "0");
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const ano = agora.getFullYear();
  const hora = String(agora.getHours()).padStart(2, "0");
  const minuto = String(agora.getMinutes()).padStart(2, "0");
  return `${dia}/${mes}/${ano} às ${hora}:${minuto}`;
}

function construirHtmlBoletimInterno() {
  const discente = obterDadosDiscenteBoletim();
  const emitidoEm = obterDataHoraAtual();
  const mediaGeral = (
    disciplinas.reduce((soma, item) => soma + converterNotaParaNumero(item.media), 0) / disciplinas.length
  ).toFixed(1).replace(".", ",");

  const linhasTabela = disciplinas.map((item) => `
    <tr>
      <td><strong>${escaparTexto(item.codigo)}</strong></td>
      <td>${escaparTexto(item.nome)}</td>
      <td>${escaparTexto(item.professor)}</td>
      <td>${escaparTexto(item.mediaBimestre)}</td>
      <td><strong>${escaparTexto(item.media)}</strong></td>
      <td>${escaparTexto(item.estado)}</td>
    </tr>
  `).join("");

  return `
    <div class="folha-boletim" id="folha-oficial-boletim">
      <div class="cabecalho-folha-boletim">
        <div>
          <h3>Faculdade de Tecnologia e Engenharia</h3>
          <p>Boletim Acadêmico Oficial • Semestre 2026/2</p>
        </div>
        <div class="crg-boletim">
          <span>CRG Geral</span>
          <strong>${mediaGeral}</strong>
        </div>
      </div>

      <div class="dados-discente-boletim">
        <div><span>Estudante: </span><strong>${escaparTexto(discente.nome)}</strong></div>
        <div><span>Matrícula: </span><strong>${escaparTexto(discente.matricula)}</strong></div>
        <div><span>Curso: </span><strong>${escaparTexto(discente.curso)}${discente.periodo ? ` (${escaparTexto(discente.periodo)})` : ""}</strong></div>
        <div><span>E-mail: </span><strong>${escaparTexto(discente.email)}</strong></div>
      </div>

      <div class="tabela-boletim-scroll">
        <table class="tabela-boletim">
          <thead>
            <tr>
              <th>Código</th>
              <th>Disciplina</th>
              <th>Docente</th>
              <th>1º Bim</th>
              <th>Média</th>
              <th>Situação</th>
            </tr>
          </thead>
          <tbody>
            ${linhasTabela}
          </tbody>
        </table>
      </div>

      <div class="rodape-folha-boletim">
        <span>Emitido em ${emitidoEm}</span>
        <span>Código de verificação: <strong>BOL-2026-${escaparTexto(discente.matricula)}</strong></span>
      </div>
    </div>
  `;
}

function construirDocumentoCompletoBoletimHtml() {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Boletim Escolar 2026/2 - Portal do Aluno</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 36px auto; max-width: 860px; color: #0f172a; line-height: 1.5; }
    .folha-boletim { border: 1.5px solid #cbd5e1; border-radius: 10px; padding: 28px; }
    .cabecalho-folha-boletim { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #e2e8f0; padding-bottom: 14px; margin-bottom: 18px; }
    .cabecalho-folha-boletim h3 { margin: 0 0 4px; font-size: 18px; }
    .cabecalho-folha-boletim p { margin: 0; font-size: 13px; color: #475569; }
    .crg-boletim { background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 8px 14px; text-align: right; }
    .crg-boletim span { display: block; font-size: 11px; color: #2563eb; font-weight: bold; }
    .crg-boletim strong { font-size: 20px; }
    .dados-discente-boletim { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px 16px; margin-bottom: 18px; font-size: 13px; }
    .tabela-boletim { width: 100%; border-collapse: collapse; font-size: 13px; }
    .tabela-boletim th, .tabela-boletim td { padding: 10px 12px; border: 1px solid #e2e8f0; text-align: left; }
    .tabela-boletim th { background: #f8fafc; font-size: 11px; text-transform: uppercase; color: #475569; }
    .rodape-folha-boletim { margin-top: 18px; padding-top: 12px; border-top: 1px dashed #cbd5e1; display: flex; justify-content: space-between; font-size: 12px; color: #475569; }
  </style>
</head>
<body>
  ${construirHtmlBoletimInterno()}
</body>
</html>`;
}

function abrirBoletim() {
  const container = document.querySelector("#conteudo-previa-boletim");
  if (!container || !modalBoletim) return;

  container.innerHTML = construirHtmlBoletimInterno();
  if (typeof modalBoletim.showModal === "function") {
    modalBoletim.showModal();
  }
}

function fecharBoletim() {
  if (modalBoletim && modalBoletim.open) {
    modalBoletim.close();
  }
}

function baixarBoletimArquivo() {
  const htmlCompleto = construirDocumentoCompletoBoletimHtml();
  const blob = new Blob([htmlCompleto], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const linkDownload = document.createElement("a");
  linkDownload.href = url;
  linkDownload.download = "Boletim_Academico_2026_2.html";
  document.body.appendChild(linkDownload);
  linkDownload.click();
  linkDownload.remove();
  URL.revokeObjectURL(url);

  mostrarMensagem("Boletim_Academico_2026_2.html baixado com sucesso!");
}

function imprimirBoletimPdf() {
  const htmlCompleto = construirDocumentoCompletoBoletimHtml();
  const janelaImpressao = window.open("", "_blank", "width=900,height=700");
  if (!janelaImpressao) {
    window.print();
    return;
  }

  janelaImpressao.document.write(htmlCompleto);
  janelaImpressao.document.close();
  janelaImpressao.focus();
  janelaImpressao.print();
  mostrarMensagem("Preparando boletim para impressão ou salvamento em PDF.");
}

function mostrarMensagem(texto) {
  const mensagem = document.querySelector("#mensagem");
  mensagem.textContent = texto;
  mensagem.classList.add("visivel");
  window.setTimeout(() => mensagem.classList.remove("visivel"), 2800);
}

// ==========================================================================
// 3. EVENTOS E INICIALIZAÇÃO
// ==========================================================================

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    document.querySelector(".filtro.ativo").classList.remove("ativo");
    botao.classList.add("ativo");
    atualizarDisciplinas();
  });
});

campoBusca.addEventListener("input", atualizarDisciplinas);

document.querySelector("#abrir-simulador").addEventListener("click", () => {
  abrirSimulador("MAT204");
});

document.querySelector("#fechar-simulador")?.addEventListener("click", fecharSimulador);
document.querySelector("#concluir-simulador")?.addEventListener("click", fecharSimulador);
document.querySelector("#resetar-simulador")?.addEventListener("click", () => {
  if (campoNotaExame) campoNotaExame.value = "6.0";
  sincronizarMediaDaDisciplinaSelecionada();
});

document.querySelector("#formulario-simulador")?.addEventListener("submit", (evento) => {
  evento.preventDefault();
  atualizarResultado();
});

modalSimulador?.addEventListener("click", (evento) => {
  if (evento.target === modalSimulador) {
    fecharSimulador();
  }
});

[campoMediaAtual, campoNotaExame].forEach((campo) => {
  campo?.addEventListener("input", atualizarResultado);
  campo?.addEventListener("blur", () => {
    campo.value = limitarNota(Number(campo.value)).toFixed(1);
    atualizarResultado();
  });
});

seletorDisciplinaSimulador?.addEventListener("change", sincronizarMediaDaDisciplinaSelecionada);

document.querySelector("#baixar-boletim")?.addEventListener("click", abrirBoletim);
document.querySelector("#fechar-boletim")?.addEventListener("click", fecharBoletim);
document.querySelector("#cancelar-boletim")?.addEventListener("click", fecharBoletim);
document.querySelector("#confirmar-download-boletim")?.addEventListener("click", baixarBoletimArquivo);
document.querySelector("#imprimir-boletim-pdf")?.addEventListener("click", imprimirBoletimPdf);

modalBoletim?.addEventListener("click", (evento) => {
  if (evento.target === modalBoletim) {
    fecharBoletim();
  }
});

document.querySelectorAll("[data-aviso]").forEach((botao) => {
  botao.addEventListener("click", () => mostrarMensagem(botao.dataset.aviso));
});

popularOpcoesSimulador();
sincronizarMediaDaDisciplinaSelecionada();
atualizarDisciplinas();
