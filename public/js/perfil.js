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