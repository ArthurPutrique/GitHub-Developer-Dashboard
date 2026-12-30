let botao = document.getElementById("btn-pesquisa");
let erro = document.getElementById("erro");
let sucesso = document.getElementById("sucesso");
let intervalo;
let temporizadorErro;
let temporizadorSucesso;

function coletarInformação() {
  botao.addEventListener("click", () => {
    let usuario = document.getElementById("usuarios").value.trim();
    limparAlertas();

    if (usuario === "") {
      alertaErro();
    } else {
      executarPesquisa(usuario);
    }
  });
}

async function executarPesquisa(usuario) {
  alertaAguarde();

  try {
    let response = await fetch(`https://api.github.com/users/${usuario}`);
    let data = await response.json();

    if (response.ok) {
      document.getElementById("nome").innerHTML =
        `<h5>Nome:</h5> <p>${data.name || "Nome não informado"}</p>`;

      document.getElementById("fotoDePerfil").src = data.avatar_url;

      document.getElementById("biografia").innerHTML =
        `<h5>Biografia:</h5> <p>${data.bio || "Este usuário não possui biografia."}</p>`;

      alertaSucesso();
    } else {
      alertaUsuarioNaoEncontrado();
    }
  } catch (error) {
    alertaRequisicao();
  } finally {
    cliqueDesativado();
  }
}

// Funções Auxiliares

function desativarBotao() {
  botao.disabled = true;
}

function ativarBotao() {
  botao.disabled = false;
  botao.innerText = "Pesquisar";
}

// Temporizador de 5 segundos para os alertas

function iniciarTemporizador(elemento, tipo) {
  if (tipo === "erro") {
    clearTimeout(temporizadorErro);

    temporizadorErro = setTimeout(() => {
      elemento.style.display = "none";
    }, 5000);
  } else {
    clearTimeout(temporizadorSucesso);

    temporizadorSucesso = setTimeout(() => {
      elemento.style.display = "none";
    }, 5000);
  }
}

function alertaErro() {
  erro.innerHTML = `<h3>ERRO:</h3> Preencha todos os Campos!`;
  erro.style.display = "block";
  sucesso.style.display = "none";

  iniciarTemporizador(erro, "erro");
}

function alertaSucesso() {
  sucesso.innerHTML = `<h3>SUCESSO:</h3> Usuário encontrado corretamente!`;
  sucesso.style.display = "block";
  erro.style.display = "none";

  iniciarTemporizador(sucesso, "sucesso");
}

function limparAlertas() {
  clearTimeout(temporizadorErro);
  clearTimeout(temporizadorSucesso);

  erro.style.display = "none";
  sucesso.style.display = "none";
}

function alertaRequisicao() {
  erro.innerHTML = `
    <h3>ERRO NA REQUISIÇÃO:</h3>
    Não foi possível realizar a pesquisa.
    Verifique sua conexão e tente novamente!
  `;

  erro.style.display = "block";
  sucesso.style.display = "none";

  iniciarTemporizador(erro, "erro");
}

function alertaAguarde() {
  sucesso.innerHTML = `
    <h3>AGUARDE...</h3>
    Pesquisa sendo realizada, aguarde alguns instantes!
  `;

  sucesso.style.display = "block";
  erro.style.display = "none";

  iniciarTemporizador(sucesso, "sucesso");
}

function alertaUsuarioNaoEncontrado() {
  erro.innerHTML = `
    <h3>USUÁRIO NÃO ENCONTRADO:</h3>
    Não encontramos esse usuário no GitHub.
    Confira o nome informado!
  `;

  erro.style.display = "block";
  sucesso.style.display = "none";

  iniciarTemporizador(erro, "erro");
}

function cliqueDesativado() {
  desativarBotao();

  clearInterval(intervalo);

  let numero = 7;

  botao.innerText = `Aguarde ${numero}s`;

  intervalo = setInterval(() => {
    numero--;

    if (numero > 0) {
      botao.innerText = `Aguarde ${numero}s`;
    } else {
      clearInterval(intervalo);
      ativarBotao();
    }
  }, 1000);
}

coletarInformação();
