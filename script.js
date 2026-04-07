//  1. PROJETOS DINÂMICOS

// Array de objetos (titulo, descricao, link)
const projetos = [
  {
    titulo: "Projeto 01 - Portfólio",
    descricao: "Meu portfólio feito com HTML, CSS e JavaScript.",
    link: "https://github.com/Cesar-silvaxp"
  },

];

// Seleciona o container
const container = document.querySelector("#projetos");

// Template + innerHTML (EXATAMENTE como o professor pediu)
let html = "<h2>Meus Projetos</h2>";

projetos.forEach(projeto => {
  html += `
    <article>
      <h3>${projeto.titulo}</h3>
      <p>${projeto.descricao}</p>
      <a href="${projeto.link}" target="_blank">Ver no GitHub</a>
    </article>
  `;
});

// Insere no HTML
container.innerHTML = html;

// 2. FORMULÁRIO COM ALERTA

// Seleciona o formulário
const form = document.querySelector("form");

// Evento submit
form.addEventListener("submit", function(event) {
  event.preventDefault(); // impede recarregar

  // Captura valores
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();

  // Validação simples
  if (nome === "" || email === "") {
    alert("Preencha todos os campos!");
    return;
  }

  // Alerta de sucesso
  alert("Mensagem enviada com sucesso! ✅");

  // Limpa o formulário
  form.reset();
});

// 3. BOTÃO DE TEMA

// Seleciona botão e body
const botaoTema = document.getElementById("temaBtn");
const body = document.body;

// Evento de clique
botaoTema.addEventListener("click", function() {

  // Alterna classe
  body.classList.toggle("dark-theme");

  // Alterna texto do botão
  if (body.classList.contains("dark-theme")) {
    botaoTema.textContent = "Claro";
  } else {
    botaoTema.textContent = "Escuro";
  }

});


