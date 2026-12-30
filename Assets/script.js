
let botao = document.getElementById("btn-pesquisa");
let erro = document.getElementById("erro");
let sucesso = document.getElementById("sucesso");

let intervalo;
let temporizadorErro;
let temporizadorSucesso;

// ========================================
// PESQUISA DO USUÁRIO
// ========================================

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

  // Permite pesquisar pressionando Enter
  document.getElementById("usuarios").addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !botao.disabled) {
      botao.click();
    }
  });
}

// ========================================
// EXECUTAR PESQUISA
// ========================================

async function executarPesquisa(usuario) {
  desativarBotao();
  alertaAguarde();

  try {
    let response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(usuario)}`
    );

    if (!response.ok) {
      if (response.status === 404) {
        alertaUsuarioNaoEncontrado();
      } else {
        alertaRequisicao();
      }
      return;
    }

    let data = await response.json();

    // Buscar repositórios
    let respostaRepositorios = await fetch(
      `https://api.github.com/users/${encodeURIComponent(usuario)}/repos?sort=updated&per_page=100`
    );

    if (!respostaRepositorios.ok) {
      throw new Error("Falha ao buscar repositórios.");
    }

    let repositorios = await respostaRepositorios.json();

    // Exibir informações
    exibirPerfil(data);
    exibirEstatisticas(data);
    exibirRepositorios(repositorios);

    alertaSucesso();

  } catch (error) {
    console.error("Erro:", error);
    alertaRequisicao();

  } finally {
    cliqueDesativado();
  }
}

// ========================================
// EXIBIR PERFIL
// ========================================

function exibirPerfil(data) {
  let nome = document.getElementById("nome");
  let foto = document.getElementById("fotoDePerfil");
  let biografia = document.getElementById("biografia");

  nome.replaceChildren();

  let tituloNome = document.createElement("h5");
  tituloNome.textContent = "Nome:";

  let textoNome = document.createElement("p");
  textoNome.textContent = data.name || data.login;

  nome.append(tituloNome, textoNome);

  foto.src = data.avatar_url;
  foto.alt = `Foto de perfil de ${data.login}`;

  biografia.replaceChildren();

  let tituloBio = document.createElement("h5");
  tituloBio.textContent = "Biografia:";

  let textoBio = document.createElement("p");
  textoBio.textContent =
    data.bio || "Este usuário não possui biografia.";

  biografia.append(tituloBio, textoBio);
}

// ========================================
// EXIBIR ESTATÍSTICAS
// ========================================

function exibirEstatisticas(data) {
  let area = document.getElementById("estatisticas");

  area.replaceChildren();

  let titulo = document.createElement("h2");
  titulo.textContent = "Estatísticas do desenvolvedor";

  area.appendChild(titulo);

  criarCardEstatistica(
    area,
    "Repositórios públicos",
    data.public_repos
  );

  criarCardEstatistica(
    area,
    "Seguidores",
    data.followers
  );

  criarCardEstatistica(
    area,
    "Seguindo",
    data.following
  );

  criarCardEstatistica(
    area,
    "Gists públicos",
    data.public_gists
  );
}

function criarCardEstatistica(area, titulo, valor) {
  let card = document.createElement("div");
  card.className = "card-estatistica";

  let nome = document.createElement("h3");
  nome.textContent = titulo;

  let numero = document.createElement("p");
  numero.textContent = valor;

  card.append(nome, numero);
  area.appendChild(card);
}

// ========================================
// EXIBIR REPOSITÓRIOS
// ========================================

function exibirRepositorios(repositorios) {
  let area = document.getElementById("area-repositorios");

  area.replaceChildren();

  let titulo = document.createElement("h2");
  titulo.textContent = "Repositórios públicos";

  area.appendChild(titulo);

  if (repositorios.length === 0) {
    let mensagem = document.createElement("p");
    mensagem.textContent = "Este usuário não possui repositórios públicos.";
    area.appendChild(mensagem);
    return;
  }

  repositorios.forEach((repositorio) => {
    let card = document.createElement("div");
    card.className = "repositorio";

    let nome = document.createElement("h3");
    let link = document.createElement("a");

    link.textContent = repositorio.name;
    link.href = repositorio.html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    nome.appendChild(link);

    let descricao = document.createElement("p");
    descricao.textContent =
      repositorio.description || "Sem descrição disponível.";

    let linguagem = document.createElement("p");
    linguagem.textContent =
      `Linguagem: ${repositorio.language || "Não informada"}`;

    let estrelas = document.createElement("p");
    estrelas.textContent =
      `⭐ ${repositorio.stargazers_count} estrelas`;

    card.append(nome, descricao, linguagem, estrelas);

    area.appendChild(card);
  });
}

// ========================================
// CONTROLE DO BOTÃO
// ========================================

function desativarBotao() {
  botao.disabled = true;
}

function ativarBotao() {
  botao.disabled = false;
  botao.innerText = "Pesquisar";
}

function cliqueDesativado() {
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

// ========================================
// CONTROLE DOS ALERTAS
// ========================================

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

function limparAlertas() {
  clearTimeout(temporizadorErro);
  clearTimeout(temporizadorSucesso);

  erro.style.display = "none";
  sucesso.style.display = "none";
}

function alertaErro() {
  erro.innerHTML = `
    <h3>ERRO:</h3>
    Preencha todos os campos!
  `;

  erro.style.display = "block";
  sucesso.style.display = "none";

  iniciarTemporizador(erro, "erro");
}

function alertaSucesso() {
  sucesso.innerHTML = `
    <h3>SUCESSO:</h3>
    Usuário encontrado corretamente!
  `;

  sucesso.style.display = "block";
  erro.style.display = "none";

  iniciarTemporizador(sucesso, "sucesso");
}

function alertaAguarde() {
  sucesso.innerHTML = `
    <h3>AGUARDE...</h3>
    Pesquisa sendo realizada, aguarde alguns instantes!
  `;

  sucesso.style.display = "block";
  erro.style.display = "none";

  // O carregamento fica visível até a resposta da API.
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

// ========================================
// INICIALIZAR PROJETO
// ========================================

coletarInformação();
