document.addEventListener("DOMContentLoaded", () => {
  showNotification("✅ Compra realizada con éxito");
});

function showNotification(message) {
  const notif = document.createElement("div");
  notif.textContent = message;
  notif.style.position = "fixed";
  notif.style.top = "20px";
  notif.style.right = "20px";
  notif.style.backgroundColor = "#2ecc71";
  notif.style.color = "#fff";
  notif.style.padding = "10px 20px";
  notif.style.borderRadius = "5px";
  notif.style.zIndex = "9999";
  document.body.appendChild(notif);
  setTimeout(() => notif.remove(), 3000);
}