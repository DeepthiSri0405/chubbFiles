import { getProducts } from "./api.js";
import {
  clearMessage,
  renderCart,
  renderProducts,
  showLoading,
  showMessage,
  updateCartCount,
} from "./ui.js";

let products = [];
let cart = [];

function syncCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  updateCartCount(totalItems);
  renderCart(cart);
}

async function loadProducts() {
  clearMessage();
  showLoading(true);
  document.querySelector("#productList").innerHTML = "";
  try {
    products = await getProducts();
    renderProducts(products);
  } catch (error) {
    console.error("unable to load", error);
    showMessage(
      `couldnt load products ${error.message},please check your internet connection`
    );
  } finally {
    showLoading(false);
  }
}

document.addEventListener("cart:add", (event) => {
  const product = event.detail;
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  syncCart();
});

document.addEventListener("cart:qty", (event) => {
  const { id, delta } = event.detail;
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter((entry) => entry.id !== id);
  }
  syncCart();
});

syncCart();
loadProducts();