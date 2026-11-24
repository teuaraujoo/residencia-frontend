// Dados de exemplo da tela. Troque os valores pelos dados do seu projeto.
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
    codigo: "CC402", nome: "Engenharia de Software", sigla: "ES", professor: "Prof. Me. Armando Silveira", turma: "Turma A · Sala 302",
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

const lista = document.querySelector("#lista-disciplinas");
const campoBusca = document.querySelector("#busca-disciplina");
const botoesFiltro = document.querySelectorAll(".filtro");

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
      ${disciplina.risco ? `<div class="aviso-disciplina"><span>Você precisa de pelo menos 7,4 na Prova Oficial 2 para alcançar média semestral 7,0 e evitar o exame final.</span><button type="button" class="simular-disciplina">Simular cenário</button></div>` : ""}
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
    botao.addEventListener("click", abrirSimulador);
  });
}

function abrirSimulador() {
  document.querySelector("#modal-simulador").showModal();
}

function atualizarResultado() {
  const media = Number(document.querySelector("#media-atual").value);
  const exame = Number(document.querySelector("#nota-exame").value);
  const resultado = (media + exame) / 2;
  const texto = resultado >= 5
    ? `Média final estimada: ${resultado.toFixed(1).replace(".", ",")} — aprovação no exame.`
    : `Média final estimada: ${resultado.toFixed(1).replace(".", ",")} — ainda abaixo de 5,0.`;
  document.querySelector("#resultado-simulador").textContent = texto;
}

function mostrarMensagem(texto) {
  const mensagem = document.querySelector("#mensagem");
  mensagem.textContent = texto;
  mensagem.classList.add("visivel");
  window.setTimeout(() => mensagem.classList.remove("visivel"), 2800);
}

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    document.querySelector(".filtro.ativo").classList.remove("ativo");
    botao.classList.add("ativo");
    atualizarDisciplinas();
  });
});

campoBusca.addEventListener("input", atualizarDisciplinas);
document.querySelector("#abrir-simulador").addEventListener("click", abrirSimulador);
document.querySelectorAll("#media-atual, #nota-exame").forEach((campo) => {
  campo.addEventListener("input", atualizarResultado);
});
document.querySelector("#disciplina-simulador").addEventListener("change", (evento) => {
  document.querySelector("#media-atual").value = evento.target.value;
  atualizarResultado();
});
document.querySelectorAll("[data-aviso]").forEach((botao) => {
  botao.addEventListener("click", () => mostrarMensagem(botao.dataset.aviso));
});

atualizarDisciplinas();





