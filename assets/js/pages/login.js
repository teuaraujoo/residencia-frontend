const EMAIL_MOCKADO = "lucas@email.com";
const SENHA_MOCKADA = "lucas123";
const TAMANHO_MINIMO_DA_SENHA = 6;
const CHAVE_DO_USUARIO_LEMBRADO = "portal-usuario-lembrado";
const PAGINA_INICIAL = "pages/home.html";

const DADOS_USUARIO_PADRAO = {
  nome: "Lucas Albuquerque",
  email: EMAIL_MOCKADO,
  matricula: "202301489",
  curso: "3° ano do EM",
  periodo: ""
};

document.addEventListener("DOMContentLoaded", () => {
  const formularioDeLogin = document.getElementById("formulario-de-login");
  const campoUsuario = document.getElementById("campo-usuario");
  const campoSenha = document.getElementById("campo-senha");
  const opcaoLembrarUsuario = document.getElementById("opcao-lembrar-usuario");
  const botaoMostrarSenha = document.getElementById("botao-mostrar-senha");
  const botaoEntrar = document.getElementById("botao-entrar");
  const mensagemDeErro = document.getElementById("mensagem-de-erro");
  const textoDoErro = document.getElementById("texto-do-erro");
  const mensagemInformativa = document.getElementById("mensagem-informativa");
  const textoInformativo = document.getElementById("texto-informativo");
  const botaoPreencherTeste = document.getElementById("botao-preencher-teste");
  const botaoRecuperarSenha = document.getElementById("botao-recuperar-senha");
  const botaoAjudaSecretaria = document.getElementById("botao-ajuda-secretaria");

  if (!formularioDeLogin) {
    return;
  }

  function preencherUsuarioLembrado() {
    const usuarioLembrado = localStorage.getItem(CHAVE_DO_USUARIO_LEMBRADO);
    if (usuarioLembrado) {
      campoUsuario.value = usuarioLembrado;
      opcaoLembrarUsuario.checked = true;
    }
  }

  function alternarVisibilidadeDaSenha() {
    const senhaEstaOculta = campoSenha.type === "password";

    campoSenha.type = senhaEstaOculta ? "text" : "password";
    botaoMostrarSenha.setAttribute("aria-label", senhaEstaOculta ? "Ocultar senha" : "Mostrar senha");
    botaoMostrarSenha.innerHTML = senhaEstaOculta
      ? '<i class="fa-regular fa-eye-slash" aria-hidden="true"></i>'
      : '<i class="fa-regular fa-eye" aria-hidden="true"></i>';
  }

  function exibirErro(mensagem, campo) {
    if (mensagemInformativa) {
      mensagemInformativa.hidden = true;
    }
    textoDoErro.textContent = mensagem;
    mensagemDeErro.hidden = false;
    if (campo) {
      campo.parentElement.classList.add("campo-invalido");
      campo.focus();
    }
  }

  function exibirInformacao(mensagem) {
    mensagemDeErro.hidden = true;
    if (mensagemInformativa && textoInformativo) {
      textoInformativo.textContent = mensagem;
      mensagemInformativa.hidden = false;
    }
  }

  function limparErro(campo) {
    if (campo) {
      campo.parentElement.classList.remove("campo-invalido");
    }
    mensagemDeErro.hidden = true;
  }

  function validarLogin(email, senha) {
    if (!email) {
      exibirErro("Informe seu e-mail institucional.", campoUsuario);
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      exibirErro("Digite um endereço de e-mail válido.", campoUsuario);
      return false;
    }

    if (!senha || senha.length < TAMANHO_MINIMO_DA_SENHA) {
      exibirErro(`A senha deve ter pelo menos ${TAMANHO_MINIMO_DA_SENHA} caracteres.`, campoSenha);
      return false;
    }

    if (email.toLowerCase() !== EMAIL_MOCKADO || senha !== SENHA_MOCKADA) {
      campoUsuario.parentElement.classList.add("campo-invalido");
      exibirErro("E-mail ou senha inválidos. Verifique suas credenciais e tente novamente.", campoSenha);
      return false;
    }

    return true;
  }

  function salvarPreferenciaDeLembrar(email) {
    if (opcaoLembrarUsuario.checked) {
      localStorage.setItem(CHAVE_DO_USUARIO_LEMBRADO, email);
    } else {
      localStorage.removeItem(CHAVE_DO_USUARIO_LEMBRADO);
    }
  }

  function obterDestinoPosLogin() {
    const parametros = new URLSearchParams(window.location.search);
    const destino = parametros.get("destino");

    // Garante redirecionamento apenas para páginas internas válidas do portal.
    if (destino && /^pages\/[a-z0-9\-]+\.html$/i.test(destino)) {
      return destino;
    }

    return PAGINA_INICIAL;
  }

  function entrarNoPortal() {
    const manterConectado = Boolean(opcaoLembrarUsuario.checked);

    if (typeof window.salvarSessaoAutenticada === "function") {
      window.salvarSessaoAutenticada(DADOS_USUARIO_PADRAO, manterConectado);
    } else {
      const dados = JSON.stringify({ ...DADOS_USUARIO_PADRAO, autenticado: true });
      sessionStorage.setItem("portal-aluno-sessao", dados);
      if (manterConectado) {
        localStorage.setItem("portal-aluno-sessao", dados);
      }
    }

    botaoEntrar.disabled = true;
    botaoEntrar.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> <span>Entrando...</span>';

    const destinoFinal = obterDestinoPosLogin();
    setTimeout(() => {
      window.location.href = destinoFinal;
    }, 550);
  }

  preencherUsuarioLembrado();

  botaoMostrarSenha.addEventListener("click", alternarVisibilidadeDaSenha);

  [campoUsuario, campoSenha].forEach((campo) => {
    campo.addEventListener("input", () => limparErro(campo));
  });

  if (botaoPreencherTeste) {
    botaoPreencherTeste.addEventListener("click", () => {
      campoUsuario.value = EMAIL_MOCKADO;
      campoSenha.value = SENHA_MOCKADA;
      limparErro(campoUsuario);
      limparErro(campoSenha);
      exibirInformacao("Credenciais de demonstração preenchidas. Clique em Entrar no Portal.");
    });
  }

  if (botaoRecuperarSenha) {
    botaoRecuperarSenha.addEventListener("click", () => {
      exibirInformacao("Para testes do portal, utilize lucas@email.com e senha lucas123. Em produção, procure a Secretaria.");
    });
  }

  if (botaoAjudaSecretaria) {
    botaoAjudaSecretaria.addEventListener("click", () => {
      exibirInformacao("Atendimento da Secretaria Acadêmica: secretaria@academico.edu.br • Ramal 4020.");
    });
  }

  formularioDeLogin.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const email = campoUsuario.value.trim();
    const senha = campoSenha.value;

    if (!validarLogin(email, senha)) {
      return;
    }

    salvarPreferenciaDeLembrar(email.toLowerCase());
    entrarNoPortal();
  });
});
