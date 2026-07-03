/* Renderiza os produtos de products.js no grid */

// Imagem exibida quando a foto do produto ainda não foi adicionada
const IMG_PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'>
      <rect width='400' height='400' fill='#0c2940'/>
      <text x='200' y='185' font-family='Arial' font-size='60' text-anchor='middle'>🐟</text>
      <text x='200' y='245' font-family='Arial' font-size='18' fill='#9db4c6' text-anchor='middle'>Foto do produto</text>
    </svg>`
  );

function criarCard(produto) {
  const card = document.createElement("article");
  card.className = "card";

  const badge = produto.badge
    ? `<span class="card-badge">${produto.badge}</span>`
    : "";

  const cupom = produto.cupom
    ? `<p class="card-cupom">🏷️ Use o cupom: <code>${produto.cupom}</code></p>`
    : "";

  card.innerHTML = `
    <img class="card-img" src="${produto.img}" alt="${produto.nome}" loading="lazy"
         onerror="this.onerror=null;this.src='${IMG_PLACEHOLDER}'" />
    <div class="card-body">
      ${badge}
      <h3 class="card-nome">${produto.nome}</h3>
      <p class="card-preco"><small>a partir de</small>${produto.preco}</p>
      ${cupom}
      <a class="btn-comprar" href="${produto.link}" target="_blank" rel="noopener sponsored">
        🛒 Comprar no Mercado Livre
      </a>
    </div>
  `;
  return card;
}

function renderizarProdutos() {
  const grid = document.getElementById("product-grid");
  if (!grid || typeof PRODUTOS === "undefined") return;
  PRODUTOS.forEach((p) => grid.appendChild(criarCard(p)));
}

document.addEventListener("DOMContentLoaded", () => {
  renderizarProdutos();
  const ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
});
