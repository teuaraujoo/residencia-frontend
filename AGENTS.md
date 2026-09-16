# Diretrizes para agentes de IA

Estas regras valem para todo o repositório. Qualquer agente de IA que criar,
alterar, mover ou revisar conteúdo neste projeto deve segui-las.

## Idioma do projeto

- Use português do Brasil em todo texto criado no projeto.
- Escreva em português os nomes de domínio, variáveis, constantes, funções,
  classes, identificadores, arquivos e pastas.
- Escreva em português textos da interface, mensagens, comentários,
  documentação, descrições de testes e mensagens de erro.
- Use `lang="pt-BR"` nos documentos HTML.
- Use ortografia correta nos textos apresentados ao usuário.
- Não use acentos, cedilha ou espaços em identificadores, nomes de arquivos e
  nomes de pastas. Use acentos normalmente nos textos visíveis e na
  documentação.

## Convenções de nomenclatura

### Arquivos e pastas

- Use letras minúsculas e `kebab-case` em nomes compostos.
- Escolha nomes claros, descritivos e em português.
- Mantenha a extensão em minúsculas.
- Exemplos: `dados-pessoais.html`, `menu-lateral.js` e
  `comprovantes-matricula/`.

### Variáveis

- Use `camelCase`.
- Prefira substantivos que expressem o conteúdo da variável.
- Use nomes completos e evite abreviações sem significado evidente.
- Exemplos: `nomeDoAluno`, `listaDeAtividades` e `dataDeMatricula`.

### Constantes

- Use `SNAKE_CASE` com letras maiúsculas.
- Escolha nomes em português que expressem valores imutáveis ou configurações.
- Exemplos: `LIMITE_DE_FALTAS` e `URL_DO_PORTAL`.

### Funções

- Use `camelCase`.
- Comece o nome com um verbo no infinitivo que descreva a ação.
- Mantenha cada função concentrada em uma responsabilidade.
- Exemplos: `validarLogin()`, `carregarDocumentos()` e
  `calcularFrequencia()`.

### Classes e identificadores de HTML e CSS

- Use nomes em português e `kebab-case` para atributos `class` e `id`.
- Nomeie os elementos pela finalidade, e não pela aparência visual.
- Exemplos: `menu-principal`, `cartao-de-atividade` e `mensagem-de-erro`.

### Classes de JavaScript

- Use `PascalCase` e substantivos em português.
- Exemplos: `Aluno`, `DocumentoAcademico` e `GerenciadorDeHorarios`.

## Código e conteúdo

- Use somente HTML, CSS e JavaScript puro, salvo quando uma tarefa autorizar
  explicitamente outra tecnologia.
- Escreva comentários apenas quando explicarem uma decisão ou regra que o
  próprio código não deixa clara.
- Mantenha comentários curtos, atualizados e em português.
- Preserve conteúdo existente que não faça parte da alteração solicitada.
- Ajuste para estas convenções todo nome novo ou diretamente modificado.
- Não faça renomeações amplas e não relacionadas apenas para adequar código
  antigo; trate essa mudança em uma tarefa específica.

## Exceções técnicas

- Preserve palavras reservadas, elementos e atributos das linguagens, APIs do
  navegador, formatos, extensões e nomes exigidos por ferramentas ou padrões.
- Preserve nomes definidos por serviços externos quando alterá-los quebrar uma
  integração.
- Arquivos convencionais como `index.html`, `README.md`, `LICENSE` e
  `AGENTS.md` podem manter seus nomes padronizados.
- Documente em português qualquer exceção nova que não seja evidente.

## Commits

- Siga a especificação **Conventional Commits**.
- Use o formato `tipo(escopo opcional): descrição`.
- Mantenha o tipo padronizado em inglês. Use, conforme a natureza da mudança,
  `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `perf`, `build`,
  `ci` ou `revert`.
- Escreva o escopo e a descrição em português do Brasil. Não use acentos,
  cedilha ou espaços no escopo.
- Inicie a descrição com um verbo no presente do indicativo, use letras
  minúsculas e não finalize o título com ponto.
- Quando necessário, use o corpo do commit para explicar o motivo e o impacto
  da mudança, também em português.
- Marque alterações incompatíveis com `!` antes dos dois-pontos. Explique a
  incompatibilidade no corpo ou no rodapé do commit.
- Exemplos: `feat(autenticacao): adiciona estrutura da tela de login`,
  `fix(estilos): corrige caminhos dos arquivos de estilo` e
  `docs: atualiza documentação de execução`.

## Verificação antes de concluir

- Confirme que todos os nomes novos seguem estas convenções.
- Procure termos desnecessários em outro idioma e substitua-os por português.
- Verifique se caminhos, importações e referências continuam válidos após uma
  renomeação.
- Execute as validações disponíveis no projeto e informe qualquer etapa que não
  tenha sido possível executar.
- Resuma em português as alterações realizadas.
