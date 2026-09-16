# residencia-frontend

## Portal do Aluno

Estrutura inicial do **Portal do Aluno**, desenvolvida somente com HTML, CSS e
JavaScript puro, sem frameworks ou ferramentas de build.

## Estrutura

```text
.
|-- AGENTS.md
|-- index.html
|-- pages/
|   |-- frequencia.html
|   |-- documentos.html
|   |-- atividades.html
|   |-- horarios.html
|   `-- calendario.html
|-- assets/
|   |-- css/
|   |   |-- global.css
|   |   `-- pages/
|   |       |-- login.css
|   |       |-- frequencia.css
|   |       |-- documentos.css
|   |       |-- atividades.css
|   |       |-- horarios.css
|   |       `-- calendario.css
|   |-- js/
|   |   |-- main.js
|   |   `-- pages/
|   |       |-- login.js
|   |       |-- frequencia.js
|   |       |-- documentos.js
|   |       |-- atividades.js
|   |       |-- horarios.js
|   |       `-- calendario.js
|   |-- images/
|   `-- icons/
`-- README.md
```

## Como executar

Não é necessário instalar dependências. Abra o arquivo `index.html` diretamente
em um navegador moderno. Como alternativa, sirva a pasta do projeto com um
servidor HTTP local de sua preferência.

## Padrões do projeto

Todo conteúdo criado ou alterado no projeto deve usar português do Brasil. Essa
regra se aplica ao código, à interface, à documentação, aos comentários e às
mensagens de commit.

Siga estas convenções de nomenclatura:

- Use nomes em português, sem acentos, cedilha ou espaços, para identificadores,
  arquivos e pastas.
- Nomeie arquivos, pastas, classes e identificadores de HTML e CSS com
  `kebab-case`, como `dados-pessoais.html` e `menu-principal`.
- Nomeie variáveis com `camelCase`, como `nomeDoAluno`.
- Nomeie constantes com `SNAKE_CASE`, como `LIMITE_DE_FALTAS`.
- Nomeie funções com um verbo no infinitivo e use `camelCase`, como
  `validarLogin()`.
- Nomeie classes de JavaScript com `PascalCase`, como
  `DocumentoAcademico`.

Preserve nomes obrigatórios das linguagens, APIs, padrões e integrações
externas. Arquivos convencionais, como `index.html`, `README.md`, `LICENSE` e
`AGENTS.md`, também podem manter seus nomes padronizados.

### Commits

Siga a especificação **Conventional Commits** no formato
`tipo(escopo opcional): descrição`. Mantenha o tipo padronizado em inglês e
escreva o escopo e a descrição em português, sem acentos no escopo. Use uma
descrição curta, iniciada por verbo no presente do indicativo e sem ponto final.

Use tipos como `feat`, `fix`, `docs`, `style`, `refactor`, `test` e `chore`.
Indique uma alteração incompatível com `!` antes dos dois-pontos e explique o
impacto no corpo ou no rodapé do commit.

Exemplos:

- `feat(autenticacao): adiciona estrutura da tela de login`
- `fix(estilos): corrige caminhos dos arquivos de estilo`
- `docs: atualiza documentação de execução`

Consulte o arquivo [`AGENTS.md`](AGENTS.md) para conhecer todas as regras que
agentes de IA devem seguir ao modificar este repositório.
