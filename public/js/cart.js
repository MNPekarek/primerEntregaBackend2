const cartKey = 'cartItems';

async function sincronizarCarritoConMongo(cid) {
  const cart = getCart();

  for (const item of cart) {
    try {
      await fetch(`/api/carts/${cid}/product/${item.id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: item.quantity })
      });
    } catch (error) {
      console.error(`Error al sincronizar ${item.title}:`, error);
    }
  }
}

function getCart() {
  return JSON.parse(localStorage.getItem(cartKey)) || [];
}

function renderCart() {
  const cartList = document.getElementById('cartList');
  cartList.innerHTML = '';

  const cart = getCart();

  if (cart.length === 0) {
    cartList.innerHTML = '<li>Tu carrito está vacío 😓</li>';
    return;
  }

  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `🛍️ Producto: ${item.title} - Cantidad: ${item.quantity}`;
    cartList.appendChild(li);
  });
}
document.getElementById("finalizarCompra")?.addEventListener("click", async () => {
  const cid = localStorage.getItem("carritoMongoId"); 

  if (!cid) {
  alert("No se encontró el carrito. Iniciá sesión o agregá productos.");
  return;
}

if (!cid || cid === "null") {
  alert("No se encontró el carrito. Iniciá sesión o agregá productos.");
  return;
}
 
 try {
    await sincronizarCarritoConMongo(cid); 
    localStorage.removeItem(cartKey);       
    window.location.href = `/api/compra/${cid}`;
  } catch (error) {
    alert("Error al procesar la compra");
    console.error(error);
  }
});


document.getElementById('clearCart')?.addEventListener('click', () => {
  localStorage.removeItem(cartKey);
  renderCart();
});

renderCart();