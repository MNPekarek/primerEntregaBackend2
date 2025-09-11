document.querySelector("form")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = e.target;
  const data = {
    first_name: form.first_name.value,
    last_name: form.last_name.value,
    email: form.email.value,
    password: form.password.value
  };

  try {
    const res = await fetch("api/auth/registro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    if (res.ok) {
      window.location.href = "/login";
    } else {
      alert("Error al registrarse");
    }
  } catch (err) {
    console.error(err);
    alert("Error al enviar datos");
  }
});