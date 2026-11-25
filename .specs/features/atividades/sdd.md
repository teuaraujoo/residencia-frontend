# Documento de Design de Software (SDD) — Tela de Atividades

## 1. Visão Arquitetural

A tela de **Atividades** integra-se à arquitetura estática do **Portal do Aluno**, reutilizando os estilos estruturais de `assets/css/global.css` (variáveis de cores, tipografia `Inter`, `.app-container`, `.sidebar`, `.main-container`, `.topbar` e `.page-header`) e definindo seus componentes específicos em `assets/css/pages/atividades.css` e `pages/atividades.html`.

Para atender ao requisito de **sintaxe HTML e CSS mais simples** e à restrição de modificar os arquivos `pages/atividades.html` e `assets/css/pages/atividades.css`:
- Utiliza-se CSS Grid e Flexbox diretos, sem aninhamentos desnecessários.
- Utiliza-se uma única classe de cor semântica (`.amarelo`, `.vermelho`, `.azul`, `.verde`) com variáveis CSS locais (`--cor-destaque`, `--cor-fundo`, `--cor-borda`) para estilizar tanto os 4 cards de resumo quanto os cards de atividades e etiquetas, reduzindo drasticamente a repetição de regras CSS.
- Para a tela de detalhes, utiliza-se o elemento nativo `<dialog id="modal-detalhes">` do HTML5 aliado a funções simples declaradas em `assets/js/pages/atividades.js` para abrir/fechar o modal com os dados da atividade selecionada e executar a filtragem/limpeza da barra de busca.

## 2. Mapeamento de Disciplinas (Alinhado com Horários)

Todas as atividades utilizam rigorosamente as disciplinas e os professores da tela `pages/horarios.html`:

| Disciplina                | Professor(a)        | Status do Card | Cor      |
| :------------------------ | :------------------ | :------------- | :------- |
| **Banco de Dados**        | Profa. Renata Lima  | `PENDENTE`     | Amarelo  |
| **Cálculo Numérico**      | Prof. Carlos Silva  | `ATRASADA`     | Vermelho |
| **3° ano do EM**          | Prof. Marcos Mendes | `EM BREVE`     | Azul     |
| **Redes de Computadores** | Prof. Daniel Torres | `EM BREVE`     | Azul     |
| **Tutoria / Mentoria**    | Coordenação ES      | `CONCLUÍDA`    | Verde    |

## 3. Estrutura de Componentes HTML e Classes CSS

Seguindo as diretrizes de `AGENTS.md`, todas as novas classes e identificadores da página de atividades estão em português e em `kebab-case`:

### 3.1. Cabeçalho do Módulo
- Reutiliza `.page-header`, `.header-title-group` e `.tags-group` de `global.css`.
- Adiciona `.acoes-cabecalho` à direita com os botões `Sincronizar Agenda` (`.botao-secundario`) e `Exportar Grade` (`.botao-primario`).

### 3.2. Cards Informativos de Resumo (`.grade-resumo`)
- Grade de 4 colunas (`grid-template-columns: repeat(4, 1fr)`).
- Cada item usa `.cartao-resumo` combinado com a classe de cor (`.azul`, `.amarelo`, `.vermelho`, `.verde`).
- Estrutura interna enxuta: `.topo-resumo` (título + ícone), `<strong class="numero-resumo">` e `<small class="legenda-resumo">`.

### 3.3. Barra de Busca, Filtros e Limpador (`.barra-filtros`)
- Contêiner flexível com:
  - `.campo-busca`: ícone de lupa + `<input id="input-busca" type="search">`.
  - `.controles-filtro`: três elementos `<select>` (`#filtro-disciplina`, `#filtro-status`, `#filtro-periodo`) e o botão limpador `<button id="botao-limpar" class="botao-limpar">`.

### 3.4. Grade de Cards de Atividades (`.grade-atividades`)
- Grade responsiva de 3 colunas (`grid-template-columns: repeat(3, 1fr)`).
- Cada card usa `<article class="cartao-atividade [amarelo|vermelho|azul|verde]">` com atributos `data-disciplina`, `data-status` e `data-periodo` para filtragem simples.
- Elementos internos:
  - `.topo-cartao`: `<span class="etiqueta-status">` + `<span class="tipo-atividade">`.
  - `<h3>`: título da atividade.
  - `<p class="nome-disciplina">`: nome da matéria.
  - `<div class="etiqueta-prazo">`: ícone e data de entrega.
  - `<div class="rodape-cartao">`: metadado secundário (anexos, atraso, grupo, duração ou avaliação) + `<button class="botao-detalhes">Ver detalhes →</button>`.
- Inclui também o card `.cartao-monitoria` para orientação sobre plantões de dúvidas.

### 3.5. Tela / Modal de Detalhes (`<dialog id="modal-detalhes" class="modal-detalhes">`)
- Exibe os detalhes completos da atividade clicada:
  - `.cabecalho-modal`: etiqueta de status + código da atividade + botão fechar (`✕`).
  - `.corpo-modal`:
    - Título completo (`#modal-titulo`), disciplina (`#modal-disciplina`) e docente (`#modal-professor`).
    - `.banner-prazo-modal`: prazo limite (`#modal-prazo`) e pontuação (`#modal-pontuacao`).
    - Seção **Orientações e Instruções** (`#modal-orientacoes`).
    - Seção **Materiais Anexados pelo Docente** (`.grade-anexos` com cartões de arquivo).
    - Caixa **Observação do Professor** (`.caixa-observacao`).
    - Seção **Submissão do Trabalho** (`.area-upload`, `<textarea>` de comentário e texto de histórico de envios).
  - `.rodape-modal`: botões `Cancelar` e `Enviar Atividade`.

