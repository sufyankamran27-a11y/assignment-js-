let allProducts = [];


async function getData() {
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();
  allProducts = data.products;
  renderProducts(allProducts);
}

getData();

function renderProducts(products) {
  const container = document.getElementById("products");
  container.innerHTML = "";

  products.map((product) => {
    container.innerHTML += `
      <div class="card">
        <img src="${product.thumbnail}" />
        <h3>${product.title}</h3>
        <p>${product.description.slice(0, 50)}...</p>
        <p class="price">$${product.price}</p>
      </div>
    `;
  });
}

// Sort Ascending
function sortAscending() {
  const sorted = [...allProducts].sort((a, b) => a.price - b.price);
  renderProducts(sorted);
}

// Sort Descending
function sortDescending() {
  const sorted = [...allProducts].sort((a, b) => b.price - a.price);
  renderProducts(sorted);
}