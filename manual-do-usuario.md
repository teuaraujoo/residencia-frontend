# Manual do Usuário — Portal do Aluno
**Sistema de Gestão Acadêmica Integrada**  
**Projeto:** Residência Tecnológica em Software  
**Squad:** Squad 5  
**Versão da Aplicação:** 2.4 | **Semestre:** 2026/2  

---

## Sumário

- [1. Introdução](#1-introdução)
  - [1.1. Propósito do Documento](#11-propósito-do-documento)
  - [1.2. Escopo do Sistema](#12-escopo-do-sistema)
  - [1.3. Público-Alvo](#13-público-alvo)
  - [1.4. Princípios de Design e Usabilidade](#14-princípios-de-design-e-usabilidade)
- [2. Visão Geral da Ferramenta](#2-visão-geral-da-ferramenta)
  - [2.1. Arquitetura da Solução Frontend](#21-arquitetura-da-solução-frontend)
  - [2.2. Identidade Visual e Organização de Cores](#22-identidade-visual-e-organização-de-cores)
  - [2.3. Mapa de Navegação dos Módulos](#23-mapa-de-navegação-dos-módulos)
- [3. Requisitos e Pré-requisitos de Acesso](#3-requisitos-e-pré-requisitos-de-acesso)
  - [3.1. Requisitos de Hardware](#31-requisitos-de-hardware)
  - [3.2. Navegadores Homologados](#32-navegadores-homologados)
  - [3.3. Conectividade e Recursos de Rede](#33-conectividade-e-recursos-de-rede)
  - [3.4. Resoluções Recomendadas](#34-resoluções-recomendadas)
- [4. Como Começar](#4-como-começar)
  - [4.1. Como Acessar a Ferramenta](#41-como-acessar-a-ferramenta)
  - [4.2. Primeiro Acesso e Autenticação (Login)](#42-primeiro-acesso-e-autenticação-login)
  - [4.3. Compreendendo a Interface e Navegando pelos Menus](#43-compreendendo-a-interface-e-navegando-pelos-menus)
  - [4.4. Exemplo Prático de Utilização Passo a Passo](#44-exemplo-prático-de-utilização-passo-a-passo)
  - [4.5. Orientações para Dificuldades Iniciais](#45-orientações-para-dificuldades-iniciais)
- [5. Principais Funcionalidades](#5-principais-funcionalidades)
  - [5.1. Painel Geral do Estudante (Home)](#51-painel-geral-do-estudante-home)
  - [5.2. Grade Horária e Rotina Semanal (Horários)](#52-grade-horária-e-rotina-semanal-horários)
  - [5.3. Acompanhamento de Frequência e Assiduidade (Frequência)](#53-acompanhamento-de-frequência-e-assiduidade-frequência)
  - [5.4. Boletim de Notas e Avaliações (Notas)](#54-boletim-de-notas-e-avaliações-notas)
  - [5.5. Gestão de Atividades e Submissão de Trabalhos (Atividades)](#55-gestão-de-atividades-e-submissão-de-trabalhos-atividades)
  - [5.6. Calendário Acadêmico Interativo (Calendário)](#56-calendário-acadêmico-interativo-calendário)
  - [5.7. Secretaria Virtual e Emissão de Documentos e Atestados](#57-secretaria-virtual-e-emissão-de-documentos-e-atestados)
  - [5.8. Central de Ajuda, Notificações e Perfil do Usuário (Header)](#58-central-de-ajuda-notificações-e-perfil-do-usuário-header)
- [6. Limitações da Versão Atual](#6-limitações-da-versão-atual)
  - [6.1. Funcionalidades Não Implementadas](#61-funcionalidades-não-implementadas)
  - [6.2. Restrições de Utilização](#62-restrições-de-utilização)
  - [6.3. Problemas Conhecidos e Tratamentos](#63-problemas-conhecidos-e-tratamentos)
  - [6.4. Melhorias Previstas](#64-melhorias-previstas)
  - [6.5. Condições Atuais de Uso](#65-condições-atuais-de-uso)
- [7. Dúvidas Frequentes (FAQ)](#7-dúvidas-frequentes-faq)

---

## 1. Introdução

### 1.1. Propósito do Documento
Este manual apresenta de forma completa, didática e padronizada as instruções de uso, as funcionalidades, a navegação e as características técnicas do **Portal do Aluno**. O documento consolida as entregas da Squad 5 no âmbito da Residência Tecnológica em Software, servindo de guia prático para estudantes, docentes e avaliadores.

### 1.2. Escopo do Sistema
O **Portal do Aluno** é uma aplicação web desenvolvida para centralizar e facilitar o acompanhamento acadêmico diário do estudante. Dentre suas principais funcionalidades, destacam-se:
- Autenticação segura com envelope de proteção para todas as páginas internas do portal;
- Consulta a horários de aulas organizados por dia da semana, turnos, professores e salas;
- Acompanhamento detalhado de frequência, justificativa de faltas com protocolo e exportação de relatórios;
- Consulta ao boletim escolar com Coeficiente de Rendimento Geral (CRG), download/impressão do boletim e simulador de média final;
- Gestão de prazos e submissão de atividades avaliativas com anexos;
- Calendário acadêmico interativo para todos os meses e anos com filtros por categoria;
- Emissão digital de documentos acadêmicos e fluxo guiado de emissão de atestados diretamente pela barra lateral.

### 1.3. Público-Alvo
- **Estudantes:** Usuários principais da aplicação, representados no ambiente de referência pelo discente *Lucas Albuquerque* (Matrícula: `202301489`, turma `3° ano do EM`, e-mail `lucas@email.com`);
- **Professores e Coordenadores:** Responsáveis pelo acompanhamento pedagógico, lançamento de notas, frequências e avisos;
- **Secretaria Acadêmica:** Gestão de solicitações de documentos, protocolos de justificativa e atestados.

### 1.4. Princípios de Design e Usabilidade
A interface foi construída integralmente com **HTML5 semântico, CSS3 e JavaScript puro (Vanilla JS)**, sem frameworks ou bibliotecas externas de UI. Seus pilares são:
1. **Consistência Visual:** Layout compartilhado (*sidebar fixa*, *topbar* e *área de conteúdo*) injetado de forma centralizada em todas as telas autenticadas;
2. **Hierarquia Clara:** Tipografia *Inter* com escalas calibradas para leitura rápida;
3. **Cores Semânticas:** Verde (`#10b981`) para regular/concluído, Amarelo (`#f59e0b`) para atenção/pendente, Vermelho (`#ef4444`) para risco/atraso/logout e Azul (`#2563eb`) para ações primárias;
4. **Proteção e Resiliência:** Envelope de autenticação que redireciona acessos não autenticados para a tela de login e tratamento amigável de páginas inexistentes via tela 404.

---

## 2. Visão Geral da Ferramenta

### 2.1. Arquitetura da Solução Frontend
A aplicação adota uma arquitetura modular e organizada:

```text
residencia-frontend/
├── index.html                   # Tela de Login (entrada protegida)
├── 404.html                     # Tratamento global de páginas não encontradas
├── manual-do-usuario.md         # Manual consolidado em Markdown
├── manual-do-usuario.pdf        # Versão oficial do manual em PDF
├── AGENTS.md                    # Diretrizes técnicas do projeto
├── docs/
│   └── imagens/                 # Capturas de tela utilizadas no manual
├── pages/                       # Módulos protegidos da aplicação
│   ├── home.html                # Painel Geral do Aluno
│   ├── horarios.html            # Grade de horários e salas
│   ├── frequencia.html          # Controle de assiduidade, exportação e justificativas
│   ├── notas.html               # Boletim, download e simulador de média final
│   ├── atividades.html          # Gestão de prazos e submissões
│   ├── calendario.html          # Calendário acadêmico interativo
│   ├── documentos.html          # Central de documentos digitais
│   └── 404.html                 # Fallback de erro para rotas internas
└── assets/                      # Recursos compartilhados
    ├── componentes/
    │   └── layout-padrao.html   # Estrutura padrão de Sidebar e Topbar
    ├── css/
    │   ├── global.css           # Estilos globais, dropdowns e modal de atestado
    │   └── pages/               # Folhas de estilo individuais por tela
    └── js/
        ├── main.js              # Envelope de autenticação, layout, modal de atestado e 404
        └── pages/               # Scripts comportamentais de cada módulo
```

### 2.2. Identidade Visual e Organização de Cores

| Identificador              | Código Hex | Finalidade e Contexto de Uso                                            |
| :------------------------- | :--------- | :---------------------------------------------------------------------- |
| **Primária Institucional** | `#2563eb`  | Botões principais, links ativos, indicadores de entrega e seleção       |
| **Azul-Marinho Escuro**    | `#0f1b3d`  | Destaques da marca, card da próxima aula e dia selecionado no calendário|
| **Verde de Sucesso**       | `#10b981`  | Atividades concluídas, status regular, frequência elevada e aprovação   |
| **Amarelo de Atenção**     | `#f59e0b`  | Atividades pendentes, prazo próximo e alertas de rotina                 |
| **Vermelho de Alerta**     | `#ef4444`  | Prazos expirados, faltas críticas e botão de encerramento de sessão     |
| **Superfície dos Cards**   | `#ffffff`  | Fundo de cartões, formulários, tabelas e modais                         |
| **Fundo da Aplicação**     | `#f4f6fb`  | Fundo geral contrastante de baixa saturação                             |
| **Tipografia Principal**   | `#0f172a`  | Títulos e indicadores de alto contraste                                 |
| **Texto Secundário**       | `#64748b`  | Subtítulos, metadados e legendas informativas                           |

### 2.3. Mapa de Navegação dos Módulos

```text
[ Tela de Login (index.html) ] ──(Autenticação lucas@email.com)──> [ Envelope Autenticado ]
                                                                          │
                                                                          ▼
                                                            [ Home (pages/home.html) ]
                                                              ├── 1. Horários
                                                              ├── 2. Frequência
                                                              ├── 3. Notas
                                                              ├── 4. Atividades
                                                              ├── 5. Calendário
                                                              ├── 6. Documentos
                                                              └── [Sidebar] Emitir Atestado
```

---

## 3. Requisitos e Pré-requisitos de Acesso

### 3.1. Requisitos de Hardware
- **Computador ou Notebook:** Processador dual-core de 1.6 GHz ou superior, 2 GB de memória RAM e resolução recomendada de 1366x768 pixels ou superior;
- **Dispositivos Móveis (Tablets e Smartphones):** Dispositivos modernos com largura mínima de 360px.

### 3.2. Navegadores Homologados
- **Google Chrome:** Versão 100 ou superior (Recomendado);
- **Mozilla Firefox:** Versão 100 ou superior;
- **Microsoft Edge:** Versão 100 ou superior;
- **Apple Safari:** Versão 15 ou superior;
- **Opera:** Versão 85 ou superior.

### 3.3. Conectividade e Recursos de Rede
- Acesso à internet para carregamento inicial da fonte *Inter* e dos ícones *FontAwesome* via CDN;
- JavaScript habilitado nas configurações do navegador para funcionamento do envelope de autenticação, injeção do layout e interações modais.

### 3.4. Resoluções Recomendadas
- **Desktop:** 1920x1080 ou 1366x768 pixels;
- **Tablet:** 768px a 1024px;
- **Mobile:** 360px a 480px com reorganização automática dos cartões.

---

## 4. Como Começar

### 4.1. Como Acessar a Ferramenta
1. **Acesso por Servidor Web Local (Recomendado):**
   - No Visual Studio Code, abra a pasta do projeto, clique com o botão direito em `index.html` e selecione **Open with Live Server**;
   - Acesse no navegador o endereço `http://127.0.0.1:5500/index.html`.
2. **Envelope de Proteção de Rotas:**
   - Caso tente abrir diretamente qualquer página interna (como `pages/home.html` ou `pages/notas.html`) sem estar autenticado, o sistema bloqueia a visualização e redireciona automaticamente para `index.html`.

### 4.2. Primeiro Acesso e Autenticação (Login)
Ao abrir `index.html`, o estudante visualiza a tela de autenticação do **Portal do Aluno**:
- **E-mail institucional de acesso:** `lucas@email.com`
- **Senha de acesso:** `lucas123`
- **Passo a passo para entrar:**
  1. Digite o e-mail `lucas@email.com` no campo **E-mail** (ou clique no botão **Preencher** na caixa *Acesso de demonstração*);
  2. Informe a senha `lucas123` no campo **Senha** (utilize o ícone de olho para exibir ou ocultar os caracteres);
  3. Marque **Manter conectado** caso deseje preservar a sessão após fechar o navegador;
  4. Clique no botão azul **Entrar no Portal**. Após validar os dados, o sistema grava a sessão autenticada e direciona para a tela inicial (`pages/home.html`).

![Tela de Login do Portal do Aluno](docs/imagens/tela-login.png)
*Figura 4.1: Tela inicial de autenticação (`index.html`) com validação de e-mail e senha, opção de visualização da senha e preenchimento rápido de demonstração.*

### 4.3. Compreendendo a Interface e Navegando pelos Menus
Após autenticar-se, o usuário visualiza o layout padronizado composto por três regiões principais:

1. **Barra Lateral Esquerda (Sidebar Fixa):**
   - Logotipo institucional **Portal Aluno • Graduação**;
   - Menu Acadêmico com links diretos para **Home**, **Horários**, **Frequência**, **Notas**, **Atividades**, **Calendário** e **Documentos**;
   - Cartão inferior **Secretaria Virtual** com botão interativo **Emitir Atestado** e versão do sistema (`Ano Letivo 2026 • v2.4`).
2. **Barra Superior (Topbar):**
   - Pílula informativa à esquerda indicando o semestre vigente;
   - À direita, ícones de **Ajuda/FAQ (`?`)**, **Notificações (Sino)** e **Perfil do Usuário** (`Lucas Albuquerque`, matrícula `202301489`).
3. **Área Principal de Conteúdo (`page-content`):**
   - Cabeçalho com identificação da seção, título, descrição e botões operacionais alinhados à direita, seguido de cartões de resumo e conteúdo do módulo.

![Estrutura Geral da Interface no Painel Home](docs/imagens/tela-home.png)
*Figura 4.2: Visão geral da interface autenticada exibindo a sidebar fixa à esquerda, topbar no topo e área principal de conteúdo da Home.*

### 4.4. Exemplo Prático de Utilização Passo a Passo
**Cenário:** *O estudante acabou de entrar no portal e deseja consultar uma atividade pendente e enviar seu trabalho.*

1. **Passo 1 — Conferir a Tela Inicial (`Home`):** Na tela inicial, verifique o card banner da próxima aula e os indicadores do semestre;
2. **Passo 2 — Acessar `Atividades`:** No menu lateral esquerdo, clique em **Atividades** (com badge numérico indicando tarefas pendentes);
3. **Passo 3 — Localizar a Tarefa:** Utilize a busca ou o seletor de disciplina para encontrar o cartão amarelo **Trabalho de Banco de Dados**;
4. **Passo 4 — Abrir Detalhes:** Clique em **`Ver detalhes →`** para abrir a janela modal com orientações do professor e arquivos anexos para download;
5. **Passo 5 — Enviar Arquivo:** Na área *Submissão do Trabalho*, selecione o arquivo (`.pdf`, `.zip` ou `.sql`), adicione um comentário opcional e clique em **Enviar Atividade**.

![Modal de Detalhes e Submissão de Atividade](docs/imagens/modal-submissao-atividade.png)
*Figura 4.3: Fluxo prático de abertura do modal de detalhes e envio de atividade avaliativa.*

### 4.5. Orientações para Dificuldades Iniciais
- **Redirecionamento inesperado para a tela de Login:** Indica que a sessão foi encerrada ou ainda não foi iniciada. Faça login novamente com `lucas@email.com` e `lucas123`;
- **Página não encontrada (Erro 404):** Caso digite uma URL inexistente após autenticado, o portal exibe a tela personalizada `404.html` com o endereço solicitado e botões de retorno seguro;
- **Ícones não aparecem corretamente:** Verifique se há conexão com a internet para o carregamento da fonte *Inter* e dos ícones *FontAwesome*.

---

## 5. Principais Funcionalidades

### 5.1. Painel Geral do Estudante (Home)
- **Nome:** Painel Geral / Início (`pages/home.html`)
- **Objetivo:** Oferecer uma visão consolidada do dia acadêmico do aluno, reunindo saudação dinâmica, métricas gerais, próxima aula, cronograma diário e atalhos rápidos.
- **Como Acessar:** Carregado automaticamente após o login ou ao clicar em **Home** na sidebar.
- **Como Utilizar:**
  1. Confira no topo a saudação conforme o horário do dia e os 4 cards de indicadores (**CRG 8,6**, **Frequência 94%**, **Atividades Pendentes 05** e **Disciplinas em Curso 05**);
  2. Veja no banner azul-marinho os detalhes da sua próxima aula e acesse os atalhos para grade horária ou AVA;
  3. Acompanhe o cronograma de aulas do dia, o mini boletim por disciplina e os eventos próximos na coluna direita.
- **Resultado Esperado:** Visão imediata das prioridades do dia sem precisar abrir cada módulo separadamente.
- **Imagem:**

![Painel Geral do Estudante (Home)](docs/imagens/tela-home.png)
*Figura 5.1: Tela inicial do portal com indicadores acadêmicos, banner da próxima aula, cronograma e atalhos.*

---

### 5.2. Grade Horária e Rotina Semanal (Horários)
- **Nome:** Grade Horária Semanal (`pages/horarios.html`)
- **Objetivo:** Apresentar a programação semanal das aulas com horários de início/término, disciplinas, salas e docentes.
- **Como Acessar:** Clique no item **Horários** na barra lateral esquerda.
- **Como Utilizar:**
  1. Utilize as abas de dias (*Todos*, *Segunda*, *Terça*, *Quarta*, *Quinta*, *Sexta*) para filtrar a grade;
  2. Selecione uma disciplina específica no filtro suspenso;
  3. Clique sobre qualquer cartão de aula na tabela para abrir o modal com detalhes completos do professor, sala e observações.
- **Resultado Esperado:** Consulta rápida e sem conflitos da rotina semanal de aulas.
- **Imagem:**

![Tela de Horários Semanais](docs/imagens/tela-horarios.png)
*Figura 5.2: Grade curricular semanal organizada por turnos, dias da semana e cartões interativos de disciplinas.*

---

### 5.3. Acompanhamento de Frequência e Assiduidade (Frequência)
- **Nome:** Gestão de Frequência Acadêmica (`pages/frequencia.html`)
- **Objetivo:** Permitir o controle das presenças, faltas e atrasos por disciplina, além de possibilitar o envio de justificativas com protocolo e a exportação de relatórios.
- **Como Acessar:** Clique no item **Frequência** na barra lateral.
- **Como Utilizar:**
  1. Analise os 4 cards de resumo no topo (**87,8% de frequência geral**, **137 presenças**, **05 atrasos** e **14 faltas**);
  2. Filtre as 5 disciplinas na barra de busca, por disciplina, status (*Regular*, *Atenção*, *Crítico*) ou ordenação;
  3. Clique em **Detalhes →** em qualquer linha para verificar o limite máximo de faltas (25%) e quantas faltas ainda restam;
  4. Clique em **Justificar falta** (no topo, no card de pendências ou dentro de *Detalhes*) para preencher disciplina, data, motivo e anexar comprovante; ao enviar, um protocolo sequencial é registrado em *Histórico de justificativas*;
  5. Clique em **Exportar** para abrir a pré-visualização e baixar o relatório em **CSV**, **HTML** ou **Imprimir / PDF**.
- **Resultado Esperado:** Controle preventivo contra reprovação por falta, registro formal de justificativas e exportação imediata do histórico de assiduidade.
- **Imagem:**

![Tela de Acompanhamento de Frequência](docs/imagens/tela-frequencia.png)
*Figura 5.3: Tela Minha frequência com indicadores de assiduidade, tabela das 5 disciplinas e botões operacionais de Exportar e Justificar falta.*

---

### 5.4. Boletim de Notas e Avaliações (Notas)
- **Nome:** Boletim de Notas e Avaliações (`pages/notas.html`)
- **Objetivo:** Disponibilizar as médias parciais, detalhamento bimestral, alerta de fechamento, emissão de boletim e simulação de nota para exame final.
- **Como Acessar:** Clique no item **Notas** na barra lateral.
- **Como Utilizar:**
  1. Consulte os cards superiores de CRG (**8,6**), status das disciplinas e o alerta de fechamento de *Cálculo Numérico*;
  2. Utilize os filtros (*Todas*, *Aprovadas*, *Em risco*, *Pendentes*) e a busca por disciplina; clique em *Ver notas e detalhes* para expandir as avaliações do 1º e 2º bimestres;
  3. Clique em **Simular média final** (ou em **Simular cenário** no card em risco) para escolher a disciplina, ajustar a média semestral e a nota do exame final, visualizando na hora se há aprovação direta, nota mínima necessária no exame ou reprovação;
  4. Clique em **Baixar boletim** para abrir a pré-visualização oficial do boletim e escolher **Baixar Boletim** (`.html`) ou **Imprimir / Salvar PDF**.
- **Resultado Esperado:** Transparência sobre o rendimento escolar e projeção exata das notas necessárias para aprovação.
- **Imagem:**

![Tela de Notas e Avaliações](docs/imagens/tela-notas.png)
*Figura 5.4a: Tela Notas e Avaliações padronizada com cabeçalho alinhado, cards de resumo, filtros e lista de disciplinas.*

![Modal Simulador de Média Final](docs/imagens/modal-simulador-notas.png)
*Figura 5.4b: Simulador de média final calculando automaticamente o resultado do exame e a nota mínima exigida pelo regimento.*

---

### 5.5. Gestão de Atividades e Submissão de Trabalhos (Atividades)
- **Nome:** Central de Atividades Acadêmicas (`pages/atividades.html`)
- **Objetivo:** Organizar trabalhos práticos, listas de exercícios e projetos por status e prazo, permitindo o envio de arquivos.
- **Como Acessar:** Clique no item **Atividades** na barra lateral.
- **Como Utilizar:**
  1. Acompanhe os 4 cards superiores (**18 totais**, **05 pendentes**, **02 atrasadas**, **11 concluídas**);
  2. Filtre por nome, disciplina, status ou período;
  3. Identifique rapidamente a urgência pela cor da borda esquerda (*Amarelo* = Pendente, *Vermelho* = Atrasada, *Azul* = Em breve, *Verde* = Concluída);
  4. Clique em **`Ver detalhes →`** para abrir o modal de orientações, baixar os arquivos do docente e enviar seu trabalho.
- **Resultado Esperado:** Cumprimento organizado dos prazos avaliativos com visualização clara de orientações e entregas.
- **Imagem:**

![Painel de Atividades Acadêmicas](docs/imagens/tela-atividades.png)
*Figura 5.5: Central de Atividades exibindo cartões de resumo, barra de filtros e tarefas categorizadas por cores.*

---

### 5.6. Calendário Acadêmico Interativo (Calendário)
- **Nome:** Calendário Acadêmico (`pages/calendario.html`)
- **Objetivo:** Exibir provas, prazos de atividades e eventos acadêmicos em grade mensal dinâmica para qualquer mês e ano.
- **Como Acessar:** Clique no item **Calendário** na barra lateral.
- **Como Utilizar:**
  1. Navegue pelos meses utilizando as setas `<` e `>`; para retornar rapidamente à data de referência, clique no botão **Hoje (18/11)** no cabeçalho;
  2. Utilize os chips interativos na base do calendário (**Todos**, **Provas**, **Atividades e entregas**, **Eventos**) para filtrar os marcadores coloridos e compromissos por categoria;
  3. Clique em qualquer dia da grade para listar os detalhes no card **Compromissos do dia**, ou clique diretamente em um item da coluna direita (**Próximos compromissos**) para navegar até a data correspondente.
- **Resultado Esperado:** Planejamento temporal claro de provas e entregas ao longo de todo o ano letivo.
- **Imagem:**

![Tela do Calendário Acadêmico](docs/imagens/tela-calendario.png)
*Figura 5.6: Calendário Acadêmico padronizado com botão Hoje (18/11), filtros por categoria na legenda e listagem de compromissos.*

---

### 5.7. Secretaria Virtual e Emissão de Documentos e Atestados
- **Nome:** Central de Documentos (`pages/documentos.html`) e Modal de Emissão de Atestado (`Sidebar`)
- **Objetivo:** Permitir a emissão instantânea de documentos oficiais (Histórico Escolar, Declaração de Matrícula, Boletim e Atestado de Frequência) e a geração guiada de atestados diretamente de qualquer tela do portal.
- **Como Acessar:** Clique em **Documentos** na barra lateral ou no botão **Emitir Atestado** no cartão *Secretaria Virtual* da sidebar.
- **Como Utilizar:**
  1. Na tela **Documentos**, pesquise ou filtre por categoria e clique em **Visualizar** ou **PDF** nos cartões disponíveis, ou em **+ Novo Documento** para registrar uma solicitação personalizada;
  2. Pelo botão **Emitir Atestado** da sidebar, siga o fluxo guiado em 3 etapas:
     - **Etapa 1 (Configurar):** escolha o tipo de atestado, finalidade e observações opcionais;
     - **Etapa 2 (Pré-visualizar):** confira a folha timbrada oficial gerada com código autenticador;
     - **Etapa 3 (Concluído):** baixe o comprovante em `.html` ou clique em **Imprimir / PDF**.
- **Resultado Esperado:** Emissão imediata de comprovantes acadêmicos autenticados sem sair da página em que o estudante está navegando.
- **Imagem:**

![Tela de Documentos Acadêmicos](docs/imagens/tela-documentos.png)
*Figura 5.7a: Central de Documentos com estatísticas de emissão e cartões de documentos oficiais.*

![Modal de Emissão de Atestado em Etapas](docs/imagens/modal-emitir-atestado.png)
*Figura 5.7b: Pré-visualização oficial do atestado na Etapa 2 do fluxo guiado acionado pela sidebar.*

---

### 5.8. Central de Ajuda, Notificações e Perfil do Usuário (Header)
- **Nome:** Menus Suspensos da Barra Superior (`Topbar`)
- **Objetivo:** Oferecer acesso rápido ao FAQ, alertas recentes e gerenciamento da sessão do usuário em qualquer tela.
- **Como Acessar:** Clique nos ícones da extremidade direita da barra superior (`?`, sino ou perfil do estudante).
- **Como Utilizar:**
  1. **Ajuda (`?`):** Expanda as dúvidas frequentes sobre matrícula, faltas, aprovação, monitoria e revisão de notas;
  2. **Notificações (Sino):** Clique sobre uma notificação para marcá-la como lida e atualizar o contador, ou clique em *Marcar todas como lidas*;
  3. **Perfil do Usuário:** Confira nome, e-mail (`lucas@email.com`), turma (`3° ano do EM`) e utilize o botão vermelho **Sair da conta** para encerrar a sessão autenticada e retornar à tela de login.
- **Resultado Esperado:** Suporte contextual rápido e encerramento seguro da sessão em dispositivos compartilhados.
- **Imagem:**

![Dropdown do Usuário na Barra Superior](docs/imagens/dropdown-usuario.png)
*Figura 5.8: Menu suspenso do usuário exibindo dados acadêmicos (3° ano do EM), e-mail institucional e botão Sair da conta.*

---

## 6. Limitações da Versão Atual

### 6.1. Funcionalidades Não Implementadas
1. **Persistência em Banco de Dados Remoto:** A versão atual opera exclusivamente no frontend; justificativas enviadas, solicitações de documentos e notificações lidas permanecem apenas na sessão ativa da página até o recarregamento;
2. **Autenticação Corporativa em Servidor:** A tela `index.html` valida o acesso mockado (`lucas@email.com` / `lucas123`) no lado do cliente via `sessionStorage`/`localStorage`, sem integração OAuth2/LDAP com servidor de identidade;
3. **Upload de Arquivos em Nuvem:** Os campos de anexo nas telas de Atividades e Frequência validam a seleção local e exibem o nome do arquivo, aguardando integração com API de armazenamento em nuvem;
4. **Geração Binária Direta de PDF no Servidor:** Os botões de PDF utilizam documentos HTML formatados e o recurso nativo de impressão/PDF do navegador (`window.print()`).

### 6.2. Restrições de Utilização
- Os dados acadêmicos exibidos pertencem ao perfil de referência de *Lucas Albuquerque* (`3° ano do EM`, Matrícula `202301489`);
- É necessário navegador moderno com suporte a `<dialog>`, CSS Grid, Flexbox e JavaScript ES6+.

### 6.3. Problemas Conhecidos e Tratamentos
- **Rotas Inexistentes:** Tentativas de acesso a páginas HTML inválidas dentro do portal autenticado são interceptadas por `main.js` e encaminhadas para a tela personalizada `404.html`;
- **Tabelas em Telas Muito Estreitas:** Em dispositivos com largura inferior a 480px, tabelas extensas (como Horários e Frequência) utilizam rolagem horizontal controlada para preservar a legibilidade das colunas.

### 6.4. Melhorias Previstas
1. Integração com API REST e banco de dados PostgreSQL para persistência real de notas, frequência e submissões;
2. Modo escuro (*Dark Mode*) configurável no menu de preferências do usuário;
3. Sincronização bidirecional do calendário acadêmico com Google Agenda e iCalendar (`.ics`);
4. Suporte a Web Push Notifications e recursos PWA para consulta off-line.

### 6.5. Condições Atuais de Uso
A aplicação encontra-se em **Fase de Homologação e Apresentação Acadêmica**, com todas as telas principais integradas, autenticadas e responsivas.

---

## 7. Dúvidas Frequentes (FAQ)

### P1: Quais são as credenciais de acesso e por que sou redirecionado para o login ao abrir outra página diretamente?
**Resposta:** Todas as telas internas são protegidas por um envelope de autenticação em `assets/js/main.js`. Caso não exista uma sessão ativa, o portal redireciona automaticamente para `index.html`. Utilize o e-mail **`lucas@email.com`** e a senha **`lucas123`** (ou o botão **Preencher**) para acessar.

### P2: Como faço para emitir um atestado ou declaração sem sair da tela em que estou?
**Resposta:** Clique no botão **Emitir Atestado** localizado no cartão *Secretaria Virtual*, na parte inferior da barra lateral esquerda. Escolha o tipo e a finalidade na Etapa 1, confira a folha timbrada na Etapa 2 e faça o download ou impressão em PDF na Etapa 3. Para outros documentos como Histórico Escolar, acesse o menu **Documentos**.

### P3: Como justificar uma falta e exportar meu relatório na tela de Frequência?
**Resposta:** Na tela **Frequência**, clique em **Justificar falta** (ou abra **Detalhes** de uma disciplina específica e clique em *Justificar falta*), informe a data, o motivo e anexe um comprovante para gerar o protocolo na lista de histórico. Para baixar seus dados, clique em **Exportar** e escolha entre **CSV**, **HTML** ou **Imprimir / PDF**.

### P4: Como funciona o cálculo e o simulador de média final na tela de Notas?
**Resposta:** De acordo com o regimento: média semestral **≥ 7,0** garante aprovação direta; entre **4,0 e 6,9**, o aluno realiza o exame final com cálculo `(Média Semestral + Nota do Exame) ÷ 2 ≥ 5,0`; abaixo de **4,0**, há reprovação direta. Clique em **Simular média final** (ou **Simular cenário**) para testar valores e conferir a nota mínima necessária no exame, ou clique em **Baixar boletim** para exportar seu boletim oficial.

### P5: Como retorno rapidamente para o dia atual ou filtro apenas provas no Calendário Acadêmico?
**Resposta:** No cabeçalho do **Calendário**, clique em **Hoje (18/11)** para retornar imediatamente à data de referência a partir de qualquer mês ou ano. Na parte inferior do calendário mensal, clique nos chips **Provas**, **Atividades e entregas**, **Eventos** ou **Todos** para filtrar os marcadores e compromissos exibidos.

### P6: Como enviar uma atividade avaliativa antes do prazo expirar?
**Resposta:** Acesse **Atividades**, localize o cartão da tarefa desejada e clique em **`Ver detalhes →`**. No modal aberto, leia as instruções, baixe os materiais de apoio, selecione seu arquivo na área de submissão (`.pdf`, `.zip` ou `.sql`) e clique em **Enviar Atividade**.

### P7: Como encerrar minha sessão com segurança ao usar um computador compartilhado?
**Resposta:** Clique sobre o seu perfil (*Lucas Albuquerque*) no canto superior direito da barra superior e clique no botão vermelho **Sair da conta**. Confirme a caixa de diálogo para limpar a sessão armazenada e retornar à tela de login, impedindo o acesso direto às páginas internas.

---

*Manual atualizado pela Squad 5 — Residência Tecnológica em Software • 2026/2.*
