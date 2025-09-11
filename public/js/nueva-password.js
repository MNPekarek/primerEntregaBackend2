document.querySelector("#resetForm")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const password = e.target.password.value;
  const params = new URLSearchParams(window.location.search);
  const token = params.get("token");

  try {
    const res = await fetch(`/api/password/reset-password?token=${token}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      alert("✅ Contraseña actualizada");
      window.location.href = "/login";
    } else {
      alert("Token inválido o expirado");
    }
  } catch (err) {
    console.error(err);
    alert("Error al actualizar contraseña");
  }
});