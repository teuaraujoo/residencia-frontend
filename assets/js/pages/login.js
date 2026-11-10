const TAMANHO_MINIMO_DA_SENHA = 6;
const CHAVE_DO_USUARIO_LEMBRADO = "portal-usuario-lembrado";
const PAGINA_INICIAL = "pages/horarios.html";

document.addEventListener("DOMContentLoaded", () => {
  const formularioDeLogin = document.getElementById("formulario-de-login");
  const campoUsuario = document.getElementById("campo-usuario");
  const campoSenha = document.getElementById("campo-senha");
  const opcaoLembrarUsuario = document.getElementById("opcao-lembrar-usuario");
  const botaoMostrarSenha = document.getElementById("botao-mostrar-senha");
  const botaoEntrar = document.getElementById("botao-entrar");
  const mensagemDeErro = document.getElementById("mensagem-de-erro");
  const textoDoErro = document.getElementById("texto-do-erro");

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
      ? '<i class="fa-regular fa-eye-slash"></i>'
      : '<i class="fa-regular fa-eye"></i>';
  }

  function exibirErro(mensagem, campo) {
    textoDoErro.textContent = mensagem;
    mensagemDeErro.hidden = false;
    campo.parentElement.classList.add("campo-invalido");
    campo.focus();
  }

  function limparErro(campo) {
    campo.parentElement.classList.remove("campo-invalido");
    mensagemDeErro.hidden = true;
  }

  function validarLogin(usuario, senha) {
    if (!usuario) {
      exibirErro("Informe sua matrícula ou e-mail.", campoUsuario);
      return false;
    }

    if (senha.length < TAMANHO_MINIMO_DA_SENHA) {
      exibirErro(`A senha deve ter pelo menos ${TAMANHO_MINIMO_DA_SENHA} caracteres.`, campoSenha);
      return false;
    }

    return true;
  }

  function salvarPreferenciaDeLembrar(usuario) {
    if (opcaoLembrarUsuario.checked) {
      localStorage.setItem(CHAVE_DO_USUARIO_LEMBRADO, usuario);
    } else {
      localStorage.removeItem(CHAVE_DO_USUARIO_LEMBRADO);
    }
  }

  // Ainda não há integração com o servidor, então o acesso apenas leva à página inicial.
  function entrarNoPortal() {
    botaoEntrar.disabled = true;
    botaoEntrar.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>Entrando...</span>';

    setTimeout(() => {
      window.location.href = PAGINA_INICIAL;
    }, 800);
  }

  preencherUsuarioLembrado();

  botaoMostrarSenha.addEventListener("click", alternarVisibilidadeDaSenha);

  [campoUsuario, campoSenha].forEach((campo) => {
    campo.addEventListener("input", () => limparErro(campo));
  });

  formularioDeLogin.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const usuario = campoUsuario.value.trim();
    const senha = campoSenha.value;

    if (!validarLogin(usuario, senha)) {
      return;
    }

    salvarPreferenciaDeLembrar(usuario);
    entrarNoPortal();
  });
});
