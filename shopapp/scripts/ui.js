const productList = document.querySelector("#productList");
const cartItems = document.querySelector("#cartItems");
const cartCount = document.querySelector("#cartCount");
const cartTotal = document.querySelector("#cartTotal");

export function showLoading(isLoading) {
  document.querySelector("#loading").classList.toggle("d-none", !isLoading);
}

export function showMessage(message, type = "danger") {
  const status = document.querySelector("#status");
  status.textContent = message;
  status.className = `alert alert-${type}`;
}

export function clearMessage() {
  const status = document.querySelector("#status");
  status.textContent = "";
  status.className = "alert d-none";
}

export function updateCartCount(count) {
  if (cartCount) {
    cartCount.textContent = count;
  }
}

export function renderCart(cart) {
  if (!cartItems || !cartTotal) return;

  cartItems.innerHTML = "";
  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="text-secondary">Your cart is empty.</p>';
    cartTotal.textContent = "$0.00";
    return;
  }

  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;

    const row = document.createElement("div");
    row.className = "d-flex align-items-center gap-2 border-bottom pb-2 mb-2";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.title;
    img.className = "cart-thumb";

    const info = document.createElement("div");
    info.className = "flex-grow-1";
    info.innerHTML = `<div class="small fw-semibold">${item.title}</div><div class="small text-secondary">$${item.price.toFixed(2)}</div>`;

    const controls = document.createElement("div");
    controls.className = "d-flex align-items-center gap-1";

    const minusBtn = document.createElement("button");
    minusBtn.type = "button";
    minusBtn.className = "btn btn-sm btn-outline-secondary";
    minusBtn.textContent = "-";
    minusBtn.addEventListener("click", () => {
      document.dispatchEvent(new CustomEvent("cart:qty", { detail: { id: item.id, delta: -1 } }));
    });

    const qty = document.createElement("span");
    qty.className = "px-1 small fw-bold";
    qty.textContent = item.quantity;

    const plusBtn = document.createElement("button");
    plusBtn.type = "button";
    plusBtn.className = "btn btn-sm btn-outline-secondary";
    plusBtn.textContent = "+";
    plusBtn.addEventListener("click", () => {
      document.dispatchEvent(new CustomEvent("cart:qty", { detail: { id: item.id, delta: 1 } }));
    });

    controls.append(minusBtn, qty, plusBtn);
    row.append(img, info, controls);
    cartItems.append(row);
  });

  cartTotal.textContent = `$${total.toFixed(2)}`;
}

export function renderProducts(products) {
  productList.innerHTML = "";
  if (products.length === 0) {
    productList.innerHTML = '<p class="text-secondary">No Products Found</p>';
    return;
  }

  products.forEach((product) => {
    const column = document.createElement("div");
    column.className = "col-12 col-sm-6 col-lg-4 col-xl-3";

    const card = document.createElement("article");
    card.className = "card product-card border-0 shadow-sm";

    const image = document.createElement("img");
    image.className = "card-img-top product-image";
    image.src = product.image;
    image.alt = product.title;
    image.loading = "lazy";
    image.onerror = () => {
      image.alt = "product image unavailable";
      image.src = "";
    };

    const body = document.createElement("div");
    body.className = "card-body d-flex flex-column";

    const category = document.createElement("small");
    category.className = "text-secondary text-capitalize mb-2";
    category.textContent = product.category;

    const title = document.createElement("h2");
    title.className = "h6 product-title";
    title.textContent = product.title;

    const price = document.createElement("p");
    price.className = "fw-bold fs-5 mb-3";
    price.textContent = `$${product.price.toFixed(2)}`;

    const button = document.createElement("button");
    button.className = "btn btn-primary mt-auto";
    button.textContent = "Add to Cart";
    button.dataset.productId = product.id;
    button.addEventListener("click", () => {
      document.dispatchEvent(new CustomEvent("cart:add", { detail: product }));
    });

    body.append(category, title, price, button);
    card.append(image, body);
    column.append(card);
    productList.append(column);
  });
}