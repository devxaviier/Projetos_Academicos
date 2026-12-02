const livros = {
  "dom-casmurro": {
    titulo: "Dom Casmurro",
    autor: "Machado de Assis",
    ano: 1899,
    genero: "Romance",
    capa: "img/livro_dom_casmurro.png",
    nota: 5,
    sinopse:
      "Bentinho relembra sua vida e tenta descobrir se Capitu o traiu com Escobar.",
  },
  "o-cortico": {
    titulo: "O Cortiço",
    autor: "Aluísio Azevedo",
    ano: 1890,
    genero: "Romance",
    capa: "img/livro_o_cortico.png",
    nota: 4,
    sinopse:
      "A vida de moradores de um cortiço no Rio de Janeiro e a ambição do português João Romão.",
  },
  "orgulho-e-preconceito": {
    titulo: "Orgulho e Preconceito",
    autor: "Jane Austen",
    ano: 1813,
    genero: "Romance",
    capa: "img/livro_orgulho_e_preconceito.png",
    nota: 5,
    sinopse:
      "Elizabeth Bennet e o Sr. Darcy precisam superar julgamentos e orgulho para se entender.",
  },
  "1984": {
    titulo: "1984",
    autor: "George Orwell",
    ano: 1949,
    genero: "Ficção científica",
    capa: "img/livro_1984.png",
    nota: 5,
    sinopse:
      "Em uma sociedade vigiada pelo Grande Irmão, Winston Smith ousa pensar por conta própria.",
  },
  duna: {
    titulo: "Duna",
    autor: "Frank Herbert",
    ano: 1965,
    genero: "Ficção científica",
    capa: "img/livro_duna.png",
    nota: 4,
    sinopse:
      "Paul Atreides chega ao planeta deserto Arrakis, fonte da valiosa especiaria.",
  },
  "o-hobbit": {
    titulo: "O Hobbit",
    autor: "J. R. R. Tolkien",
    ano: 1937,
    genero: "Fantasia",
    capa: "img/livro_hobbit.png",
    nota: 4,
    sinopse:
      "Bilbo Bolseiro embarca em uma aventura com anões para recuperar um tesouro guardado por um dragão.",
  },
  sapiens: {
    titulo: "Sapiens",
    autor: "Yuval Noah Harari",
    ano: 2011,
    genero: "Não ficção",
    capa: "img/livro_sapiens.png",
    nota: 4,
    sinopse:
      "Uma breve história da humanidade, da Idade da Pedra até os dias de hoje.",
  },
};

const id = new URLSearchParams(window.location.search).get("id");
const livro = livros[id];

if (livro) {
  document.title = `${livro.titulo} · Estante`;

  const capa = document.getElementById("livro-capa");
  capa.src = livro.capa;
  capa.alt = `Capa do livro ${livro.titulo}`;

  document.getElementById("livro-titulo").textContent = livro.titulo;
  document.getElementById("livro-info").textContent =
    `${livro.autor} · ${livro.ano} · ${livro.genero}`;
  document.getElementById("livro-nota").textContent =
    "★".repeat(livro.nota) + "☆".repeat(5 - livro.nota) + " nota média";
  document.getElementById("livro-sinopse").textContent = livro.sinopse;
} else {
  document.getElementById("livro-titulo").textContent = "Livro não encontrado";
  document.getElementById("livro-info").textContent =
    "Volte ao catálogo e escolha um livro.";
}