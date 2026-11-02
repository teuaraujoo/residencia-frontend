# Plano de Tarefas (Tasks) — Tela de Atividades

## Arquivos que precisam ser modificados

1. `.specs/features/atividades/feature.md` — Especificação funcional da tela de Atividades.
2. `.specs/features/atividades/sdd.md` — Documento de Design de Software (arquitetura, componentes e padrões).
3. `.specs/features/atividades/tasks.md` — Lista de tarefas e mapeamento dos arquivos modificados.
4. `pages/atividades.html` — Estrutura HTML da página de Atividades (sidebar, topbar, cabeçalho, 4 cards informativos, barra de busca/filtros/limpador, cards de atividades coloridos por status e modal de detalhes).
5. `assets/css/pages/atividades.css` — Estilização simplificada dos componentes da página de Atividades e da tela de detalhes.
6. `assets/js/pages/atividades.js` — Comportamentos de abertura/fechamento da tela de detalhes, busca e filtragem de atividades.

---

## Lista de Tarefas

- [x] **Tarefa 1: Criar a especificação funcional e técnica da feature**
  - Documentar requisitos e critérios de aceite em `.specs/features/atividades/feature.md`.
  - Documentar decisões de design, classes CSS e vínculo com as disciplinas de Horários em `.specs/features/atividades/sdd.md`.
  - Registrar todas as tarefas e arquivos impactados em `.specs/features/atividades/tasks.md`.

- [x] **Tarefa 2: Estruturar o layout base em `pages/atividades.html`**
  - Importar fontes `Inter`, ícones `Font Awesome`, `../assets/css/global.css` e `../assets/css/pages/atividades.css`.
  - Replicar fielmente a `sidebar` e a `topbar` de `pages/horarios.html`, marcando o item **Atividades** como ativo (`class="active"`).
  - Construir o cabeçalho da página (`.page-header`) seguindo o padrão da tela de Horários.

- [x] **Tarefa 3: Implementar os 4 cards informativos de resumo em `pages/atividades.html`**
  - Criar a seção `.grade-resumo` com os 4 indicadores:
    1. **Total de Atividades** (`18` — azul)
    2. **Pendentes** (`05` — amarelo)
    3. **Atrasadas** (`02` — vermelho)
    4. **Concluídas** (`11` — verde)

- [x] **Tarefa 4: Implementar a barra de busca, filtros e limpador em `pages/atividades.html`**
  - Adicionar campo de busca por nome da atividade.
  - Adicionar filtro de disciplinas com as matérias da tela de Horários (*Banco de Dados*, *Cálculo Numérico*, *Engenharia de Software*, *Redes de Computadores* e *Tutoria / Mentoria*).
  - Adicionar filtros de status e de semestre.
  - Adicionar botão limpador (`Limpar filtros`) para restaurar a busca, os filtros e a listagem.

- [x] **Tarefa 5: Implementar os cards de atividades por cor de status em `pages/atividades.html`**
  - Criar os cards de atividades com as 4 cores de status solicitadas:
    - **Amarelo (`Pendente`)**: *Trabalho de Banco de Dados* (*Banco de Dados*).
    - **Vermelho (`Atrasada`)**: *Lista de Exercícios 03 – Integrais Duplas* (*Cálculo Numérico*).
    - **Azul (`Em breve`)**: *Projeto Final – Sprint 3 Entrega de Arquitetura* (*Engenharia de Software*).
    - **Azul (`Em breve`)**: *Seminário sobre Protocolo BGP e Roteamento* (*Redes de Computadores*).
    - **Verde (`Concluída`)**: *Artigo de Revisão e Plano de Estudos* (*Tutoria / Mentoria*).
  - Incluir o botão `Ver detalhes` em cada card e o card informativo de *Monitoria & Laboratórios*.

- [x] **Tarefa 6: Implementar a tela (modal) de detalhes da atividade em `pages/atividades.html`**
  - Estruturar o `<dialog id="modal-detalhes">` contendo cabeçalho com status e código, título, disciplina, professor responsável, prazo limite, orientações, anexos do professor, observação do docente, área de upload/submissão, comentário e histórico.
  - Conectar os botões `Ver detalhes` de cada card para abrir a tela de detalhes preenchida com as informações da respectiva atividade.

- [x] **Tarefa 7: Criar os estilos simplificados em `assets/css/pages/atividades.css`**
  - Estilizar `.grade-resumo` e `.cartao-resumo` usando variáveis de cor por classe (`.azul`, `.amarelo`, `.vermelho`, `.verde`).
  - Estilizar `.barra-filtros`, inputs, selects e botão limpador.
  - Estilizar `.grade-atividades`, `.cartao-atividade`, etiquetas e rodapé dos cards.
  - Estilizar o modal `<dialog class="modal-detalhes">` e garantir responsividade para telas menores.

