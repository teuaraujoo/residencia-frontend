# Funcionalidade: Tela de Atividades Acadêmicas

## 1. Visão Geral

A tela de **Atividades** do **Portal do Aluno** permite que o estudante acompanhe seus trabalhos práticos, listas de exercícios, projetos, seminários e prazos acadêmicos do semestre vigente (**Semestre 2026/2 — Engenharia de Software**).

A interface mantém total consistência visual e estrutural com a tela de **Horários** (`pages/horarios.html`), preservando a barra lateral de navegação (`sidebar`), a barra superior (`topbar`) e o padrão de cabeçalho de página, utilizando uma sintaxe HTML e CSS simples, limpa e direta.

## 2. Componentes Obrigatórios

1. **Estrutura Base (Sidebar e Header)**:
   - Menu lateral fixo e barra superior idênticos aos da tela de Horários, com o item **Atividades** ativo no menu.
   - Cabeçalho da página seguindo o padrão da tela de Horários (etiqueta de categoria, título `Atividades`, descrição e botões de ação rápida).

2. **4 Cards Informativos de Resumo**:
   - **Total de Atividades** (cor azul): exibe o total de atividades cadastradas no semestre (`18`).
   - **Pendentes** (cor amarela): exibe a quantidade de atividades aguardando submissão (`05`).
   - **Atrasadas** (cor vermelha): exibe a quantidade de atividades com prazo expirado (`02`).
   - **Concluídas** (cor verde): exibe a quantidade de atividades finalizadas (`11`) e o percentual concluído do semestre (`61%`).

3. **Barra de Busca, Filtros e Limpador**:
   - Campo de busca textual por nome da atividade.
   - Filtro por **Disciplina** contendo as mesmas matérias da tela de Horários:
     - *Banco de Dados*
     - *Cálculo Numérico*
     - *Engenharia de Software*
     - *Redes de Computadores*
     - *Tutoria / Mentoria*
   - Filtro por **Status** (*Todos os status*, *Pendente*, *Atrasada*, *Em breve*, *Concluída*).
   - Filtro por **Período** (*Todo o semestre*, *Esta semana*, *Este mês*).
   - Botão limpador de filtros e histórico de busca (`Limpar filtros`).

4. **Cards de Atividades com Cores por Status e Botão de Detalhes**:
   - Cada card possui destaque visual (borda e etiquetas) de acordo com sua cor de status:
     - **Amarelo**: status `PENDENTE`
     - **Vermelho**: status `ATRASADA`
     - **Azul**: status `EM BREVE`
     - **Verde**: status `CONCLUÍDA`
   - As atividades vinculam-se exclusivamente às matérias e docentes presentes na tela de Horários.
   - Cada card inclui título, matéria, tipo de atividade, data de entrega/conclusão, informação complementar no rodapé e o botão **`Ver detalhes →`**.
   - Card informativo complementar de **Monitoria & Laboratórios** ao final da grade.

5. **Tela (Modal) de Detalhes da Atividade**:
   - Acionada ao clicar no botão **`Ver detalhes`** de qualquer card de atividade.
   - Apresenta status, código da atividade, título completo, disciplina, professor responsável, prazo limite com pontuação, orientações e instruções, materiais anexados pelo docente, observação do professor, área de submissão de arquivos, comentário opcional, histórico de envio e botões para cancelar ou enviar a atividade.

## 3. Critérios de Aceite

- [x] Manter `sidebar` e `topbar` iguais à tela de Horários (`pages/horarios.html`).
- [x] Seguir o padrão de cabeçalho e título da tela de Horários.
- [x] Exibir os 4 cards informativos (Total, Pendentes, Atrasadas e Concluídas).
- [x] Exibir barra de busca, seletores de filtro e botão limpador funcionais.
- [x] Exibir cards de atividades nas 4 cores exigidas (vermelho, amarelo, verde e azul para "em breve").
- [x] Utilizar as mesmas matérias da tela de Horários em todas as atividades.
- [x] Abrir a tela de detalhes correspondente ao clicar no botão "Ver detalhes".
- [x] Utilizar sintaxe HTML e CSS simples e semântica, alterando `pages/atividades.html` e `assets/css/pages/atividades.css`.

