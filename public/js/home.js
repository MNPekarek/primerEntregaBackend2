
const cartKey = "cartItems";

document.querySelector("form")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("/api/auth/logout", {
      method: "GET",
      credentials: "include"
    });

    if (res.ok) {
      alert("👋 Sesión cerrada");
      window.location.href = "/login";
    } else {
      alert("Error al cerrar sesión");
    }
  } catch (err) {
    console.error(err);
    alert("Error inesperado");
  }
});
function getCart() {
  return JSON.parse(localStorage.getItem(cartKey)) || [];
}

function saveCart(cart) {
  localStorage.setItem(cartKey, JSON.stringify(cart));
}

function showNotification(message, type = "success") {
  const notif = document.getElementById("notification");
  notif.textContent = message;
  notif.className = "notification show";

  notif.style.backgroundColor = type === "error" ? "#e74c3c" : "#2ecc71";

  setTimeout(() => {
    notif.className = "notification hidden";
  }, 2500);
}

function addToCart(productId, productTitle) {
  let cart = getCart();

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, title: productTitle, quantity: 1 });
  }

  saveCart(cart);
  showNotification(`✅ "${productTitle}" agregado al carrito`);
}