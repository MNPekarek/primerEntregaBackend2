document.querySelector("form")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = e.target.email.value;

  try {
    const res = await fetch("/api/password/recuperar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });

    if (res.ok) {
      alert("📩 Link enviado al correo");
    } else {
      alert("Email no encontrado");
    }
  } catch (err) {
    console.error(err);
    alert("Error al enviar solicitud");
  }
});