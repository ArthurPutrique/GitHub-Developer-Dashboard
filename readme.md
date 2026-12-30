# 🚀 GitHub Developer Dashboard

Um dashboard desenvolvido para consultar e visualizar informações de perfis do GitHub através da API REST oficial.

O projeto permite pesquisar desenvolvedores, visualizar informações do perfil, consultar estatísticas e explorar repositórios públicos de maneira simples e intuitiva.

## 🖥️ Demonstração

<!-- Adicione aqui o link do projeto publicado -->

**Acesse o projeto:** [GitHub Developer Dashboard]  

## ✨ Funcionalidades

- 🔎 Pesquisa de usuários pelo nome de usuário do GitHub.
- 👤 Exibição de nome, foto de perfil e biografia.
- 📊 Estatísticas do desenvolvedor:
  - Repositórios públicos.
  - Seguidores.
  - Seguindo.
  - Gists públicos.
- 📁 Listagem dos últimos 100 repositórios públicos atualizados.
- ⭐ Exibição da quantidade de estrelas dos repositórios.
- 🔗 Links diretos para os projetos no GitHub.
- ⚠️ Alertas personalizados para erros e operações.
- ⏳ Temporizador para controle de novas pesquisas.
- 📱 Interface responsiva.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estrutura da aplicação |
| CSS3 | Estilização e responsividade |
| JavaScript | Lógica e interatividade |
| Fetch API | Requisições HTTP |
| GitHub REST API | Obtenção dos dados dos usuários |

## 📂 Estrutura do projeto

```text
GitHub-Developer-Dashboard/
│
├── Assets/
│   ├── style.css
│   └── script.js
│
├── index.html
│
└── README.md
```

## ⚙️ Como executar o projeto

1. Clone este repositório:

```bash
git clone COLOQUE_AQUI_A_URL_DO_REPOSITORIO
```

2. Entre na pasta do projeto:

```bash
cd GitHub-Developer-Dashboard
```

3. Abra o arquivo `index.html` no navegador ou utilize a extensão Live Server do VS Code.

4. Digite o nome de usuário de algum desenvolvedor do GitHub e clique em **Pesquisar**.

## 🌐 API utilizada

O projeto utiliza a API REST pública do GitHub para consultar informações dos usuários e seus repositórios.

**Documentação oficial:**

https://docs.github.com/pt/rest

Principais endpoints utilizados:

```text
GET /users/{username}

GET /users/{username}/repos
```

## 🎯 Objetivo do projeto

Este projeto foi desenvolvido com o objetivo de praticar e aprimorar conhecimentos em desenvolvimento Web, principalmente no consumo de APIs REST, manipulação do DOM, programação assíncrona e organização de código JavaScript.

## 👨‍💻 Desenvolvedor

**Arthur Bertolo**

Desenvolvedor Full Stack em formação, interessado em tecnologias Web e desenvolvimento Back-End.

- GitHub: [@ArthurPutrique](https://github.com/ArthurPutrique)

---

⭐ Se gostou do projeto, deixe uma estrela no repositório!