# Manual do Usuário — Portal do Aluno
**Sistema de Gestão Acadêmica Integrada**  
**Projeto:** Residência Tecnológica em Engenharia de Software  
**Squad:** Squad 5  
**Versão da Aplicação:** 2.4 | **Semestre:** 2026/2  

---

## Sumário

- [Manual do Usuário — Portal do Aluno](#manual-do-usuário--portal-do-aluno)
  - [Sumário](#sumário)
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
    - [5.7. Secretaria Virtual e Emissão de Documentos (Documentos)](#57-secretaria-virtual-e-emissão-de-documentos-documentos)
    - [5.8. Central de Ajuda, Notificações e Logout (Header)](#58-central-de-ajuda-notificações-e-logout-header)
  - [6. Limitações da Versão Atual](#6-limitações-da-versão-atual)
    - [6.1. Funcionalidades Não Implementadas](#61-funcionalidades-não-implementadas)
    - [6.2. Restrições de Utilização](#62-restrições-de-utilização)
    - [6.3. Problemas Conhecidos e Tratamentos](#63-problemas-conhecidos-e-tratamentos)
    - [6.4. Melhorias Previstas](#64-melhorias-previstas)
    - [6.5. Condições Atuais de Uso](#65-condições-atuais-de-uso)
  - [7. Dúvidas Frequentes (FAQ)](#7-dúvidas-frequentes-faq)
    - [P1: Como faço para emitir minha Declaração de Matrícula ou Histórico Escolar autenticado?](#p1-como-faço-para-emitir-minha-declaração-de-matrícula-ou-histórico-escolar-autenticado)
    - [P2: O que devo fazer se notar divergência em alguma nota ou ausência registrada na lista de presença?](#p2-o-que-devo-fazer-se-notar-divergência-em-alguma-nota-ou-ausência-registrada-na-lista-de-presença)
    - [P3: Como funciona a navegação entre meses no Calendário Acadêmico? Posso consultar compromissos de meses anteriores ou futuros?](#p3-como-funciona-a-navegação-entre-meses-no-calendário-acadêmico-posso-consultar-compromissos-de-meses-anteriores-ou-futuros)
    - [P4: Como sei se estou aprovado por nota ou se precisarei fazer Exame Final em uma matéria?](#p4-como-sei-se-estou-aprovado-por-nota-ou-se-precisarei-fazer-exame-final-em-uma-matéria)
    - [P5: Como submeter uma atividade avaliativa antes do prazo expirar?](#p5-como-submeter-uma-atividade-avaliativa-antes-do-prazo-expirar)
    - [P6: O que acontece se eu tentar acessar uma página ou link que não existe no sistema?](#p6-o-que-acontece-se-eu-tentar-acessar-uma-página-ou-link-que-não-existe-no-sistema)
    - [P7: Como encerrar minha sessão com segurança ao utilizar computadores de laboratório ou bibliotecas?](#p7-como-encerrar-minha-sessão-com-segurança-ao-utilizar-computadores-de-laboratório-ou-bibliotecas)

---

## 1. Introdução

### 1.1. Propósito do Documento
Este manual tem por finalidade apresentar de forma completa, didática e padronizada as instruções de uso, as funcionalidades, a navegação e as características técnicas da interface do **Portal do Aluno**. O documento consolida as entregas das etapas de desenvolvimento da Residência em Engenharia de Software, oferecendo suporte tanto aos estudantes quanto aos docentes e avaliadores.

### 1.2. Escopo do Sistema
O **Portal do Aluno** é uma aplicação web voltada à centralização e visualização das principais demandas acadêmicas do estudante de graduação. Dentre suas atribuições, destacam-se:
- Consulta a horários de aulas organizados por dia da semana, turnos e blocos de horário;
- Acompanhamento de frequência escolar, faltas registradas e percentual de comparecimento regimental;
- Consulta ao boletim com notas parciais, Coeficiente de Rendimento Geral (CRG) e critérios de aprovação;
- Gestão de prazos e submissão de atividades (trabalhos práticos, listas de exercícios, sprints e seminários);
- Navegação pelo calendário acadêmico com indicação colorida de provas, entregas e eventos;
- Emissão digital autenticada de documentos acadêmicos (Histórico Escolar e Declaração de Matrícula).

### 1.3. Público-Alvo
- **Estudantes de Graduação:** Usuários primários da aplicação, representados no ambiente pelo estudante de graduação *Lucas Albuquerque* (Matrícula: `202301489`, 6º período de Engenharia de Software);
- **Professores e Coordenadores:** Responsáveis pelo acompanhamento de turmas, lançamentos e orientações;
- **Equipe da Secretaria Acadêmica:** Operadores das solicitações de protocolo e atestados.

### 1.4. Princípios de Design e Usabilidade
A interface foi projetada rigorosamente com **HTML5 semântico, CSS3 e JavaScript puro (Vanilla JS)**, sem dependência de frameworks corporativos ou bibliotecas de terceiros pesadas. Seus pilares fundamentais são:
1. **Consistência Visual:** Mesma estrutura de layout compartilhado (*sidebar fixa*, *barra superior* e *área de conteúdo principal*) em todas as telas;
2. **Hierarquia Clara:** Tipografia *Inter* com pesos e tamanhos calibrados para facilitar leitura rápida;
3. **Cores Semânticas:** Emprego intencional de cores para indicar status acadêmicos (Verde para concluído/seguro, Amarelo para pendências/atenção, Vermelho para prazos expirados/alertas e Azul para ações prioritárias/informativas);
4. **Resiliência e Acessibilidade:** Tratamento de páginas inexistentes via tela 404 personalizada e atributos de acessibilidade (`aria-label`, `role`, navegação por teclado).

---

## 2. Visão Geral da Ferramenta

### 2.1. Arquitetura da Solução Frontend
A aplicação adota uma organização estática modular, na qual os arquivos fonte dividem-se em:

```text
residencia-frontend/
├── index.html                   # Ponto de entrada (Tela de Login)
├── 404.html                     # Tratamento global de páginas não encontradas
├── manual-do-usuario.md         # Manual consolidado do usuário
├── AGENTS.md                    # Diretrizes técnicas do projeto
├── README.md                    # Instruções de execução rápida
├── pages/                       # Módulos funcionais da aplicação
│   ├── home.html                # Painel Geral do Aluno
│   ├── horarios.html            # Grade de horários e salas
│   ├── frequencia.html          # Controle de assiduidade
│   ├── notas.html               # Boletim e avaliações
│   ├── atividades.html          # Gestão de prazos e submissões
│   ├── calendario.html          # Calendário acadêmico interativo
│   ├── documentos.html          # Central de emissão de atestados
│   └── 404.html                 # Fallback de erro para a pasta pages
└── assets/                      # Recursos compartilhados
    ├── componentes/
    │   └── layout-padrao.html   # Estrutura padrão de Sidebar e Topbar
    ├── css/
    │   ├── global.css           # Estilos fundamentais, variáveis e dropdowns
    │   └── pages/               # Folhas de estilo individuais por tela
    └── js/
        ├── main.js              # Injeção global de layout, rotas e interceptador 404
        └── pages/               # Scripts comportamentais específicos
```

A injeção do cabeçalho superior e do menu lateral é orquestrada dinamicamente por `main.js`, assegurando que qualquer nova página receba automaticamente a identidade institucional completa sem duplicar código HTML.

### 2.2. Identidade Visual e Organização de Cores
A paleta cromática do sistema fundamenta-se nas seguintes variáveis:

| Identificador              | Código Hex | Finalidade e Contexto de Uso                                            |
| :------------------------- | :--------- | :---------------------------------------------------------------------- |
| **Primária Institucional** | `#2563eb`  | Botões principais, links ativos, indicadores de entrega e seleção       |
| **Azul-Marinho Escuro**    | `#0f1b3d`  | Destaques da marca, card banner da próxima aula e dia selecionado       |
| **Verde de Sucesso**       | `#10b981`  | Atividades concluídas, status regular, frequência elevada e aprovação   |
| **Amarelo de Atenção**     | `#f59e0b`  | Atividades pendentes, prazo próximo de vencimento e avisos de rotina    |
| **Vermelho de Alerta**     | `#ef4444`  | Atividades com prazo expirado, faltas críticas e botão de sair da conta |
| **Superfície dos Cards**   | `#ffffff`  | Fundo de cartões, formulários e painéis de dados                        |
| **Fundo da Aplicação**     | `#f4f6fb`  | Fundo geral contrastante de baixa saturação                             |
| **Tipografia Principal**   | `#0f172a`  | Títulos e números de alto contraste                                     |
| **Texto Secundário**       | `#64748b`  | Subtítulos, metadados de horários e legendas informativas               |

### 2.3. Mapa de Navegação dos Módulos

```text
[ Tela de Login (index.html) ]
             │
             ▼
[ Painel do Aluno (pages/home.html) ]
  ├── 1. Horários    ──> Grade semanal, horários por dia, salas e docentes
  ├── 2. Frequência  ──> Percentual global (94%), presenças e cálculo de faltas
  ├── 3. Notas       ──> Coeficiente (8,6), boletim parcial e simulador
  ├── 4. Atividades  ──> Cards coloridos, filtros de busca e modal de envio
  ├── 5. Calendário  ──> Grade mensal completa e compromissos diários
  └── 6. Documentos  ──> Histórico escolar e declaração com validação digital
```

---

## 3. Requisitos e Pré-requisitos de Acesso

### 3.1. Requisitos de Hardware
- **Computador ou Notebook:** Processador dual-core de 1.6 GHz ou superior, 2 GB de memória RAM livre e monitor com resolução mínima de 1024x768 pixels;
- **Dispositivos Móveis (Tablets e Smartphones):** Dispositivos modernos com suporte a navegadores web com viewport adaptável.

### 3.2. Navegadores Homologados
A aplicação dispensa qualquer instalação local de dependências (como Node.js ou compiladores), rodando nativamente nos navegadores:
- **Google Chrome:** Versão 100 ou superior (Recomendado);
- **Mozilla Firefox:** Versão 100 ou superior;
- **Microsoft Edge:** Versão 100 ou superior;
- **Apple Safari:** Versão 15 ou superior;
- **Opera:** Versão 85 ou superior.

### 3.3. Conectividade e Recursos de Rede
- Acesso à internet para o primeiro carregamento da fonte *Inter* e ícones *FontAwesome* servidos via CDN.
- Na ausência temporária de internet, o layout preserva as fontes do sistema operacional (`system-ui, -apple-system, sans-serif`) sem quebra de alinhamento.

### 3.4. Resoluções Recomendadas
- **Desktop (Ideal):** 1920x1080 (Full HD) ou 1366x768 pixels;
- **Tablet:** 768px a 1024px com adaptação em coluna única ou grade de 2 colunas;
- **Mobile:** 360px a 480px com reorganização vertical dos cartões e navegação acessível.

---

## 4. Como Começar

### 4.1. Como Acessar a Ferramenta
1. **Acesso Direto por Arquivo:**
   - Navegue até a pasta do projeto descompactada ou clonada;
   - Dê um duplo clique no arquivo `index.html` na raiz do projeto. Ele será aberto automaticamente em seu navegador padrão.
2. **Acesso por Servidor Web Local (Recomendado para Desenvolvimento):**
   - Caso utilize o editor Visual Studio Code, clique com o botão direito sobre `index.html` e selecione **Open with Live Server**;
   - O portal será aberto em `http://127.0.0.1:5500/index.html` ou na porta configurada pelo servidor HTTP local.

### 4.2. Primeiro Acesso e Autenticação (Login)
Ao iniciar o sistema através de `index.html`, o usuário visualiza a tela de boas-vindas do **Portal do Aluno**.
- **Identificação do Aluno:** O estudante de referência cadastrado na base acadêmica é **Lucas Albuquerque**;
- **Matrícula:** `202301489`;
- **Vínculo:** Graduação em Engenharia de Software (Semestre Letivo 2026/2);
- Para prosseguir para a área acadêmica, clique em entrar. A sessão iniciará diretamente no **Painel Geral (Home)**.

### 4.3. Compreendendo a Interface e Navegando pelos Menus
A interface do Portal do Aluno divide-se em três zonas ergonômicas fundamentais:

```text
┌─────────────────┬────────────────────────────────────────────────────────┐
│  PORTAL ALUNO   │  [Semestre 2026/2]                 (?)  (3) [Lucas v]  │ <- Topbar
├─────────────────┼────────────────────────────────────────────────────────┤
│                 │                                                        │
│ [x] Home        │  CABEÇALHO DA PÁGINA (Título, Descrição e Ações)       │
│ [ ] Horários    │                                                        │
│ [ ] Frequência  │  [Card 1]  [Card 2]  [Card 3]  [Card 4] (Métricas)    │
│ [ ] Notas       │                                                        │
│ [ ] Atividades  │  ┌───────────────────────────┬──────────────────────┐  │
│ [ ] Calendário  │  │                           │                      │  │
│ [ ] Documentos  │  │   CONTEÚDO PRINCIPAL      │   PAINEL LATERAL     │  │
│                 │  │   (Tabelas, Cards,        │   (Atalhos, Avisos,  │  │
│  [Secretaria]   │  │    Listas de Tarefas)     │    Próximos Eventos) │  │
│                 │  │                           │                      │  │
│                 │  └───────────────────────────┴──────────────────────┘  │
└─────────────────┴────────────────────────────────────────────────────────┘
```

1. **Barra Lateral Esquerda (Sidebar Fixa):**
   - **Logotipo e Curso:** Identificação institucional com ícone de capelo de formatura;
   - **Menu Acadêmico:** Links de navegação direta para os 7 módulos do sistema. O módulo atualmente visitado ganha destaque automático com fundo azul e texto realçado;
   - **Card da Secretaria Virtual:** Botão inferior para emissão rápida de atestado e exibição da versão do sistema (`Ano Letivo 2026 • v2.4`).

2. **Barra Superior (Topbar):**
   - **Pílula de Semestre:** Exibe o semestre vigente (`Semestre 2026/2 — Engenharia de Software`) acompanhado de ponto verde de status ativo;
   - **Menu de Ajuda (Ícone `?`):** Abre o dropdown de Dúvidas Frequentes (FAQ) acadêmicas;
   - **Central de Notificações (Ícone de Sino):** Exibe as notificações recentes de notas, prazos e avisos de sala, com badge numérico interativo;
   - **Perfil do Usuário:** Apresenta o avatar de Lucas Albuquerque, matrícula, dados cadastrais e o botão seguro **Sair da conta**.

3. **Área de Conteúdo Dinâmico (`page-content`):**
   - Cabeçalho padronizado da página com identificador de seção e botões operacionais;
   - Grades de métricas rápidas (4 cards temáticos no topo de cada módulo);
   - Área de trabalho central estruturada em cartões responsivos.

### 4.4. Exemplo Prático de Utilização Passo a Passo
**Cenário Real:** *O estudante deseja consultar sua próxima aula e realizar a submissão do Trabalho Prático 2 da disciplina de Banco de Dados.*

1. **Passo 1 — Acessar a Tela Inicial:**
   - Ao abrir o sistema, observe no topo da tela [Home](file:///c:/Users/teco0/Documents/GitHub/residencia-frontend/pages/home.html) o card banner escuro com a notificação da sua próxima aula: *Engenharia de Software às 19:00 no Laboratório 02*;
2. **Passo 2 — Navegar até o Módulo de Atividades:**
   - No menu lateral esquerdo, clique no item **Atividades (com badge 4)** ou no botão "Detalhes" do card de tarefas urgentes da Home;
3. **Passo 3 — Localizar a Tarefa no Módulo:**
   - Na tela [Atividades](file:///c:/Users/teco0/Documents/GitHub/residencia-frontend/pages/atividades.html), visualize o card amarelo com a inscrição `PENDENTE` referente a **Trabalho de Banco de Dados**;
   - Opcionalmente, digite `"Banco"` no campo de busca ou selecione a disciplina no seletor para filtrar instantaneamente;
4. **Passo 4 — Abrir o Modal de Detalhes:**
   - Clique no botão **`Ver detalhes →`** localizado no rodapé do card;
   - Uma tela modal suspensa será aberta sobre a página contendo:
     - Prazo de entrega: *12/09/2026 às 23:59* | Pontuação: *10,0*;
     - Orientações detalhadas do Prof. Marcos Vinícius Silveira;
     - Links para download dos arquivos de especificação anexados pelo docente;
5. **Passo 5 — Anexar e Submeter:**
   - Na seção de *Submissão do Trabalho*, clique na área de upload para selecionar seu arquivo `.pdf` ou `.sql`;
   - Escreva uma mensagem explicativa no campo *Comentário do aluno*;
   - Clique no botão azul **`Enviar Atividade`**;
   - O modal será encerrado com confirmação visual da submissão.

### 4.5. Orientações para Dificuldades Iniciais
- **Menu lateral não aparece ou está desconfigurado:** Certifique-se de que o navegador possui suporte a JavaScript ativado, pois o arquivo `assets/js/main.js` realiza a montagem estrutural do layout;
- **Endereço não encontrado ou tela 404 exibida:** A aplicação possui um interceptador inteligente que previne telas de erro cruas. Caso você clique em um recurso ainda não disponibilizado, a tela [404.html](file:///c:/Users/teco0/Documents/GitHub/residencia-frontend/pages/404.html) fornecerá botões de retorno imediato para a página de Horários ou para a página anterior;
- **Ícones não visíveis:** Verifique sua conexão com a internet para garantir o carregamento da biblioteca de ícones FontAwesome via CDN na primeira execução.

---

## 5. Principais Funcionalidades

### 5.1. Painel Geral do Estudante (Home)
- **Nome:** Painel Geral / Início ([home.html](file:///c:/Users/teco0/Documents/GitHub/residencia-frontend/pages/home.html))
- **Objetivo:** Oferecer uma visão executiva e integrada do dia a dia do aluno, reunindo a próxima aula, os prazos imediatos, métricas consolidadas e atalhos rápidos.
- **Como Acessar:** Clique no item **Home** na barra lateral de navegação ou no logotipo institucional.
- **Como Utilizar:**
  1. Visualize a saudação dinâmica no cabeçalho (*"Bom dia"*, *"Boa tarde"* ou *"Boa noite"* conforme o relógio do sistema);
  2. Acompanhe os 4 cartões de métricas (CRG 8,6, Frequência Global de 94%, 5 Atividades Pendentes e 5 Disciplinas ativas);
  3. No card banner azul-marinho, veja o horário e a sala da sua aula imediata com botão de direcionamento para o AVA;
  4. Analise as barras de rendimento por matéria para acompanhar visualmente quais disciplinas exigem maior esforço nas provas finais.
- **Resultado Esperado:** O aluno obtém a resposta instantânea sobre "qual é o meu próximo compromisso e qual prazo vence primeiro" em menos de 5 segundos de leitura.
- **Representação Visual:**
  ```text
  ┌────────────────────────────────────────────────────────────────────────┐
  │ Olá, Lucas! • Quarta-feira, 18 de novembro de 2026                     │
  │ [CRG: 8,6 (+0,4)] [Frequência: 94%] [Pendentes: 05] [Disciplinas: 05]  │
  │ ┌────────────────────────────────────────────────────────────────────┐ │
  │ │ ● SUA PRÓXIMA AULA: Engenharia de Software (ES601) - 19:00 Lab 02  │ │
  │ └────────────────────────────────────────────────────────────────────┘ │
  │ [Cronograma do Dia] [Atividades Urgentes] | [Acesso Rápido] [Eventos]  │
  └────────────────────────────────────────────────────────────────────────┘
  ```

---

### 5.2. Grade Horária e Rotina Semanal (Horários)
- **Nome:** Rotina e Grade Curricular ([horarios.html](file:///c:/Users/teco0/Documents/GitHub/residencia-frontend/pages/horarios.html))
- **Objetivo:** Exibir a programação semanal completa de aulas teóricas e práticas, professores responsáveis e localização física de salas e laboratórios.
- **Como Acessar:** Clique no item **Horários** na barra lateral.
- **Como Utilizar:**
  1. Utilize as abas de dias da semana (*Todos*, *Segunda*, *Terça*, *Quarta*, *Quinta*, *Sexta*) para alternar a visualização da grade;
  2. Utilize o menu seletor de disciplinas para filtrar aulas específicas;
  3. No rodapé, utilize os botões para exportar a grade em formato PDF ou sincronizar com o Google Agenda / iCal.
- **Resultado Esperado:** Visualização limpa da grade por blocos de horários, evitando atrasos e desencontros de salas no campus.

---

### 5.3. Acompanhamento de Frequência e Assiduidade (Frequência)
- **Nome:** Gestão de Frequência Acadêmica ([frequencia.html](file:///c:/Users/teco0/Documents/GitHub/residencia-frontend/pages/frequencia.html))
- **Objetivo:** Permitir ao aluno o controle rigoroso de suas presenças, faltas computadas e margem de segurança em relação ao limite regimental de 75% de assiduidade.
- **Como Acessar:** Clique no item **Frequência** na barra lateral.
- **Como Utilizar:**
  1. Confira o total de presenças e o percentual consolidado no topo da tela (94% de comparecimento);
  2. Localize cada matéria na tabela detalhada com número de aulas dadas, presenças, faltas e barra de progresso colorida;
  3. Verifique o status operacional: verde para *Regular* e amarelo/vermelho para matérias que exigem atenção imediata contra reprovação por falta.
- **Resultado Esperado:** Prevenção de reprovações por infrequência antes do fechamento do semestre letivo.

---

### 5.4. Boletim de Notas e Avaliações (Notas)
- **Nome:** Acompanhamento de Rendimento Escolar ([notas.html](file:///c:/Users/teco0/Documents/GitHub/residencia-frontend/pages/notas.html))
- **Objetivo:** Disponibilizar o extrato completo de avaliações (Provas Oficiais 1 e 2, Trabalhos e Projetos), média parcial e simulador de nota para exame final.
- **Como Acessar:** Clique no item **Notas** na barra lateral.
- **Como Utilizar:**
  1. Analise o card do Coeficiente de Rendimento Geral (CRG: 8,6) comparado com a média geral da turma (7,4);
  2. Consulte os cartões individuais por matéria com a discriminação de cada avaliação lançada pelo corpo docente;
  3. Observe o alerta de fechamento na disciplina de *Cálculo Numérico (MAT204)*, indicando a necessidade de nota 7,4 na Prova 2 para evitar exame final;
  4. Clique em **Simular média final** para realizar projeções de notas antes das provas.
- **Resultado Esperado:** Transparência completa sobre a situação acadêmica e cálculo automático das notas necessárias para aprovação direta.

---

### 5.5. Gestão de Atividades e Submissão de Trabalhos (Atividades)
- **Nome:** Central de Atividades Acadêmicas ([atividades.html](file:///c:/Users/teco0/Documents/GitHub/residencia-frontend/pages/atividades.html))
- **Objetivo:** Gerenciar o ciclo de vida das entregas acadêmicas, organizando prazos, arquivos de suporte e recebimento digital de trabalhos dos alunos.
- **Como Acessar:** Clique no item **Atividades** na barra lateral.
- **Como Utilizar:**
  1. Observe os 4 cards informativos superiores com o total (18), pendentes (05), atrasadas (02) e concluídas (11);
  2. Digite termos na barra de busca para filtrar atividades pelo nome em tempo real;
  3. Utilize os filtros combinados de Disciplina, Status e Período;
  4. Identifique o status visual de cada cartão:
     - **Borda Amarela:** Pendente de entrega;
     - **Borda Vermelha:** Atrasada / Prazo expirado;
     - **Borda Azul:** Em breve;
     - **Borda Verde:** Concluída e avaliada pelo docente;
  5. Clique em **`Ver detalhes →`** para abrir o modal de instruções, baixar anexos do professor e submeter os arquivos finais do projeto.
- **Resultado Esperado:** Envio organizado de tarefas com registro de data/hora, comentário ao professor e histórico de arquivos submetidos.

---

### 5.6. Calendário Acadêmico Interativo (Calendário)
- **Nome:** Calendário Acadêmico Mensal ([calendario.html](file:///c:/Users/teco0/Documents/GitHub/residencia-frontend/pages/calendario.html))
- **Objetivo:** Fornecer a visão cronológica mensal dos compromissos acadêmicos com suporte a navegação em qualquer mês e ano.
- **Como Acessar:** Clique no item **Calendário** na barra lateral.
- **Como Utilizar:**
  1. Utilize os botões de seta (`<` e `>`) no cabeçalho do mês para avançar ou retroceder entre todos os meses e anos do calendário;
  2. Identifique os pontos coloridos sob os números dos dias:
     - **Ponto Vermelho:** Provas e avaliações formais;
     - **Ponto Azul:** Entregas de atividades e trabalhos práticos;
     - **Ponto Verde:** Aulas inaugurais, plantões e eventos da coordenação;
  3. Clique sobre qualquer dia do mês para inspecionar os detalhes no card inferior **"Compromissos do dia X de [mês]"**;
  4. Na coluna direita, consulte a lista de **Próximos compromissos**. Clicar em um compromisso futuro navega automaticamente o calendário até o mês e o dia do evento.
- **Resultado Esperado:** Planejamento prévio de semanas de provas e entregas de trabalhos sem conflito de datas.

---

### 5.7. Secretaria Virtual e Emissão de Documentos (Documentos)
- **Nome:** Central de Documentos Digitais ([documentos.html](file:///c:/Users/teco0/Documents/GitHub/residencia-frontend/pages/documentos.html))
- **Objetivo:** Emissão instantânea e gratuita de documentos acadêmicos com validação institucional, QR Code e carimbo de autenticação digital.
- **Como Acessar:** Clique no item **Documentos** na barra lateral ou no botão "Emitir Atestado" do rodapé.
- **Como Utilizar:**
  1. Localize o documento desejado nos cartões principais:
     - **Histórico Escolar:** Registro curricular com disciplinas cursadas, notas, coeficientes e situação;
     - **Declaração de Matrícula:** Comprovante oficial de vínculo acadêmico ativo no semestre 2026/2;
  2. Clique no botão **Visualizar** para conferir os dados formatados em tela;
  3. Clique no botão **PDF** para baixar ou imprimir diretamente o documento assinado digitalmente;
  4. Acompanhe na tabela inferior o histórico das emissões com código de autenticação e data de deferimento.
- **Resultado Esperado:** Obtenção de comprovantes oficiais sem necessidade de deslocamento físico até a secretaria da instituição.

---

### 5.8. Central de Ajuda, Notificações e Logout (Header)
- **Nome:** Menus Suspensos do Cabeçalho Superior ([layout-padrao.html](file:///c:/Users/teco0/Documents/GitHub/residencia-frontend/assets/componentes/layout-padrao.html) / [main.js](file:///c:/Users/teco0/Documents/GitHub/residencia-frontend/assets/js/main.js))
- **Objetivo:** Fornecer suporte operacional rápido, avisos em tempo real e gerenciamento de conta do aluno em qualquer tela do sistema.
- **Como Acessar:** Clique nos ícones da extremidade direita da barra superior.
- **Como Utilizar:**
  1. **Ícone de Interrogação (`?`):** Abre o FAQ suspenso com perguntas acadêmicas em sanfonas interativas (`<details>`);
  2. **Ícone do Sino de Notificações:** Abre a lista com avisos de notas, prazos e mudanças de sala. Clique em uma notificação para marcá-la como lida ou use o botão *"Marcar todas como lidas"*;
  3. **Perfil do Aluno:** Abre o menu de perfil com dados de contato e o botão em vermelho **Sair da conta**, que encerra a sessão com segurança e redireciona para a tela inicial de login ([index.html](file:///c:/Users/teco0/Documents/GitHub/residencia-frontend/index.html)).
- **Resultado Esperado:** Resolução de dúvidas em um clique, controle de alertas e garantia de privacidade em computadores compartilhados.

---

## 6. Limitações da Versão Atual

### 6.1. Funcionalidades Não Implementadas
1. **Persistência de Dados em Banco Relacional/NoSQL:** A versão 2.4 opera inteiramente no lado do cliente (*frontend estático*). As ações de marcação de atividades, submissão de arquivos e marcação de notificações são processadas em tempo de execução e não persistem após recarregamento forçado da página;
2. **Integração Real com Gateways de Autenticação Centralizada:** O login na tela `index.html` não realiza handshake OAuth2/SAML com diretórios corporativos (LDAP/Active Directory), utilizando redirecionamento direto;
3. **Assinatura Criptográfica em Nuvem:** A emissão de documentos gera visualizações e templates de impressão fiéis ao modelo institucional, mas a aposição de assinatura digital no padrão ICP-Brasil em tempo real depende de módulo de backend complementar;
4. **Armazenamento de Arquivos Grandes (Storage):** O upload de arquivos na tela de atividades aceita extensões `.pdf`, `.zip` e `.sql`, mas a retenção física dos bytes em bucket de armazenamento em nuvem está prevista para a etapa seguinte da residência.

### 6.2. Restrições de Utilização
- A aplicação encontra-se configurada para exibição dos dados de referência do estudante **Lucas Albuquerque** no curso de **Engenharia de Software (Semestre 2026/2)**;
- Os cálculos de notas e frequências consideram a matriz curricular específica do curso de graduação da residência;
- A execução requer navegadores web modernos com suporte a CSS Flexbox, CSS Grid e JavaScript ES6. Navegadores legados (como Internet Explorer 11) não são suportados.

### 6.3. Problemas Conhecidos e Tratamentos
- **Navegação Direta em Servidores Estáticos sem Fallback:** Caso o usuário digite uma URL com caminho incorreto em servidores simples, o servidor poderia exibir erro `404 Not Found` nativo. Esse cenário foi integralmente solucionado com a criação das páginas personalizadas `404.html` (na raiz e em `pages/`) e com a interceptação de cliques no arquivo `assets/js/main.js`;
- **Redimensionamento Extremo de Tela em Tabelas Extensas:** Em resoluções horizontais inferiores a 380px, tabelas de grade horária exigem rolagem horizontal para visualização completa de todos os turnos.

### 6.4. Melhorias Previstas
1. **Camada de Backend e APIs REST:** Desenvolvimento de microserviços em Java / Spring Boot ou Node.js para suporte a operações CRUD completas;
2. **Tema Escuro (Dark Mode):** Alternância dinâmica de tema via CSS Custom Properties no dropdown de perfil;
3. **Modo Offline e Progressive Web App (PWA):** Instalação do portal como aplicativo desktop/mobile com suporte a Service Workers para consulta off-line de horários e notas;
4. **Chatbot de Suporte Integrado:** Automação do atendimento da Secretaria Virtual através de inteligência artificial generativa.

### 6.5. Condições Atuais de Uso
A ferramenta encontra-se em **Fase de Homologação e Apresentação de Squad (Protótipo Funcional de Alta Fidelidade)**, com todas as regras de negócio de frontend implementadas com sucesso e layout 100% responsivo e estável.

---

## 7. Dúvidas Frequentes (FAQ)

### P1: Como faço para emitir minha Declaração de Matrícula ou Histórico Escolar autenticado?
**Resposta:**  
Acesse o menu **Documentos** na barra lateral de navegação (ou clique no atalho *"Emitir Atestado"* no rodapé da barra lateral). Na tela exibida, localize o card correspondente ao documento desejado e clique no botão **PDF** para baixar imediatamente o arquivo com cabeçalho institucional, dados cadastrais e carimbo de autenticidade digital. Caso queira apenas conferir os dados antes do download, clique em **Visualizar**.

---

### P2: O que devo fazer se notar divergência em alguma nota ou ausência registrada na lista de presença?
**Resposta:**  
Pelo regimento acadêmico institucional, o estudante possui até **48 horas úteis** após a publicação oficial de uma avaliação para abrir pedido de revisão.  
- Na tela de **Notas**, você pode clicar no botão *"Solicitar revisão de nota"* no card inferior;  
- Caso a divergência seja referente a presenças/faltas na tela de **Frequência**, envie o comprovante correspondente (atestado médico, declaração de trabalho ou formulário de justificativa) através da **Secretaria Virtual** em até 72 horas úteis.

---

### P3: Como funciona a navegação entre meses no Calendário Acadêmico? Posso consultar compromissos de meses anteriores ou futuros?
**Resposta:**  
Sim. A tela de **Calendário** possui controle dinâmico para todos os meses e anos. Basta clicar nas setas de navegação (`<` para o mês anterior e `>` para o próximo mês) no topo do calendário. O sistema atualizará automaticamente a grade de dias e os compromissos agendados. Além disso, clicar em qualquer compromisso na coluna lateral direita de *"Próximos compromissos"* transportará o calendário diretamente para a data daquele evento.

---

### P4: Como sei se estou aprovado por nota ou se precisarei fazer Exame Final em uma matéria?
**Resposta:**  
O critério de aprovação do regimento é claro:
- **Média semestral igual ou superior a 7,0 e frequência mínima de 75%:** Aprovação direta sem necessidade de prova suplementar;
- **Média semestral entre 4,0 e 6,9:** O aluno tem direito a realizar o Exame Final. A média final será calculada por `(Média Semestral + Nota do Exame) / 2`, devendo atingir no mínimo `5,0`;
- **Média semestral inferior a 4,0 ou frequência abaixo de 75%:** Reprovação direta.  
Na tela de **Notas**, cada disciplina exibe sua etiqueta de situação (*Média Segura*, *Em Atenção* ou *Alerta de Fechamento*).

---

### P5: Como submeter uma atividade avaliativa antes do prazo expirar?
**Resposta:**  
Acesse o menu **Atividades**, localize o card da tarefa desejada e clique em **`Ver detalhes →`**. No painel modal que se abrirá, leia as instruções e desça até a seção *"Submissão do Trabalho"*. Clique no botão *"Anexar arquivo (.pdf, .zip, .sql)"*, selecione os arquivos em seu computador, preencha o comentário opcional para o docente e clique em **Enviar Atividade**.

---

### P6: O que acontece se eu tentar acessar uma página ou link que não existe no sistema?
**Resposta:**  
O sistema conta com um mecanismo integrado de proteção de rotas. Ao tentar acessar uma URL inexistente ou clicar em um recurso em desenvolvimento, você será direcionado para a tela personalizada **404 (Página Não Encontrada)**. A tela exibirá qual endereço foi tentado e disponibilizará botões de retorno rápido para a página inicial de Horários ou para a página em que você estava navegando anteriormente.

---

### P7: Como encerrar minha sessão com segurança ao utilizar computadores de laboratório ou bibliotecas?
**Resposta:**  
Nunca deixe sua sessão aberta em máquinas públicas. Clique na sua foto de perfil localizada na extremidade direita do cabeçalho superior (*topbar*). No menu suspenso aberto, clique no botão destacado em vermelho **Sair da conta**. O sistema solicitará uma rápida confirmação e direcionará seu navegador de volta para a tela inicial de autenticação (`index.html`), protegendo seus dados e notas pessoais.

---

*Manual elaborado pela Squad 5 — Residência em Engenharia de Software 2026/2.*  
*Documento homologado para entrega acadêmica.*
