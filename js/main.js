/* Renderiza os produtos de products.js no grid + animações */

// Emojis 3D (Microsoft Fluent)
const E3D = {
  carrinho: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Shopping%20cart/3D/shopping_cart_3d.png",
  etiqueta: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Label/3D/label_3d.png",
  peixe: "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Fish/3D/fish_3d.png"
};

// Imagem exibida quando a foto do produto não carrega
const IMG_PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'>
      <rect width='400' height='400' fill='#0c2940'/>
      <text x='200' y='210' font-family='Arial' font-size='20' fill='#9db4c6' text-anchor='middle'>Foto do produto</text>
    </svg>`
  );

function criarCard(produto) {
  const card = document.createElement("article");
  card.className = "card reveal";

  const badge = produto.badge
    ? `<span class="card-badge">${produto.badge}</span>`
    : "";

  const cupom = produto.cupom
    ? `<p class="card-cupom"><img class="e3d" src="${E3D.etiqueta}" alt=""> Use o cupom: <code>${produto.cupom}</code></p>`
    : "";

  card.innerHTML = `
    <div class="card-img-wrap">
      <img class="card-img" src="${produto.img}" alt="${produto.nome}" loading="lazy"
           onerror="this.onerror=null;this.src='${IMG_PLACEHOLDER}'" />
    </div>
    <div class="card-body">
      ${badge}
      <h3 class="card-nome">${produto.nome}</h3>
      <p class="card-preco"><small>a partir de</small>${produto.preco}</p>
      ${cupom}
      <a class="btn-comprar" href="${produto.link}" target="_blank" rel="noopener sponsored">
        <img class="e3d" src="${E3D.carrinho}" alt=""> Comprar no Mercado Livre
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

/* Revela elementos conforme o usuário rola a página */
function ativarReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visivel"));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          e.target.classList.add("visivel");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => obs.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  renderizarProdutos();
  ativarReveal();
  const ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
});
