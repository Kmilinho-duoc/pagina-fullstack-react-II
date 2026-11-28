const API_URL = "http://localhost:8080/api";

function getHeaders() {
  const sesion = JSON.parse(localStorage.getItem("sesionActual"));
  const headers = { "Content-Type": "application/json" };
  if (sesion?.token) {
    headers["Authorization"] = `Bearer ${sesion.token}`;
  }
  return headers;
}

// 1. Autenticación (Login)
export async function loginApi(correo, password) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ correo, password }),
  });
  if (!res.ok) throw new Error("Credenciales inválidas");
  return res.json(); // Devuelve { token, correo, nombre, tipo }
}

// 2. Productos (Público GET / Protegido Admin POST-PUT-DELETE)
export async function getProductosApi() {
  const res = await fetch(`${API_URL}/productos`);
  if (!res.ok) throw new Error("Error al obtener productos");
  return res.json();
}

export async function crearProductoApi(producto) {
  const res = await fetch(`${API_URL}/productos`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(producto),
  });
  if (!res.ok) throw new Error("No autorizado o error al crear producto");
  return res.json();
}

export async function eliminarProductoApi(id) {
  const res = await fetch(`${API_URL}/productos/${id}`, {
    method: "DELETE",
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error("Error al eliminar producto");
}