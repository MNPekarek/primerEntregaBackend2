document.querySelector("form")?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = e.target;
  const data = {
    email: form.email.value,
    password: form.password.value
  };

  try {
    const res = await fetch("/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data),
  credentials: "include"
});

if (res.ok) {
  const result = await res.json();
  localStorage.setItem("carritoMongoId", result.carritoId);
  window.location.href = "/";
} else {
  alert("Login incorrecto");
}
  } catch (err) {
    console.error(err);
    alert("Error al iniciar sesión");
  }
});