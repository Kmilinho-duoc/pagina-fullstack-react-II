import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProductosApi, eliminarProductoApi } from "../../utilidades/api";
import usarTitulo from "../../usarTitulo";

export default function ProductosAdmin() {
  usarTitulo("Productos - Administrador");

  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    getProductosApi()
      .then((data) => setProductos(data))
      .catch((error) => {
        console.error(error);
        alert("No se pudieron cargar los productos desde el servidor.");
      })
      .finally(() => setCargando(false));
  }, []);

  const eliminar = async (id) => {
    if (confirm("¿Eliminar este producto?")) {
      try {
        await eliminarProductoApi(id);
        setProductos(productos.filter((p) => p.id !== id));
        alert("Producto eliminado correctamente.");
      } catch (error) {
        console.error(error);
        alert("No se pudo eliminar el producto (verifica permisos o si tiene pedidos asociados).");
      }
    }
  };

  return (
    <main className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="font-heading display-5 mb-0">Productos</h1>
        <Link to="/admin/productos/nuevo" className="btn btn-primary">
          <i className="bi bi-plus-lg"></i> Nuevo producto
        </Link>
      </div>

      <div className="table-responsive">
        <table className="table table-striped align-middle">
          <thead>
            <tr>
              <th>Código</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Estado</th>
              <th className="text-end">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {cargando && (
              <tr>
                <td colSpan="7" className="text-center text-muted py-4">
                  Cargando productos desde el servidor...
                </td>
              </tr>
            )}
            {!cargando && productos.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center text-muted py-4">
                  No hay productos registrados.
                </td>
              </tr>
            )}
            {productos.map((p) => {
              const critico =
                p.stockCritico !== "" &&
                p.stockCritico !== undefined &&
                p.stockCritico !== null &&
                p.stock <= Number(p.stockCritico);

              return (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.nombre}</td>
                  <td>{p.categoria || "Pastelería"}</td>
                  <td>${Number(p.precio).toLocaleString("es-CL")}</td>
                  <td>{p.stock}</td>
                  <td>{critico ? "Stock crítico" : "Normal"}</td>
                  <td className="text-end">
                    <Link
                      to={`/admin/productos/${p.id}/editar`}
                      className="btn btn-sm btn-outline-secondary me-1"
                    >
                      <i className="bi bi-pencil"></i>
                    </Link>
                    <button
                      className="btn btn-sm btn-outline-secondary text-danger"
                      onClick={() => eliminar(p.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
}