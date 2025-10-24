import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import "./Productos.css";

export default function Productos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);


  const { carrito, agregarAlCarrito, eliminarDelCarrito, actualizarCantidad } = useAppContext();

  useEffect(() => {
    fetch("https://68f6ea1df7fb897c6613fc11.mockapi.io/api/productos")
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        setProductos(datos);
        setCargando(false);
      })
      .catch((error) => {
        console.error("Error!", error);
        setError("Hubo un problema al cargar los productos.");
        setCargando(false);
      });
  }, []);

  if (cargando) return <p>Cargando productos...</p>;
  if (error) return <p>{error}</p>;

  return (
    <main className="main-container">
      <ul id="lista-productos">
        {productos.map((producto) => {

          const itemEnCarrito = carrito.find((p) => p.id === producto.id);
          const cantidad = itemEnCarrito ? itemEnCarrito.cantidad || 1 : 0;

          const incrementar = () => {
            // Aumenta la cantidad
            agregarAlCarrito({ ...producto, cantidad: cantidad + 1 });
          };

          const decrementar = () => {
            if (cantidad > 1) {
              // Resta cantidad
              agregarAlCarrito({ ...producto, cantidad: cantidad - 1 });
            } else {
              // Si llega a 0, eliminar del carrito
              eliminarDelCarrito(producto.id);
            }
          };
          return (
            <li key={producto.id} className="producto-card">
              <h2>{producto.nombre}</h2>
              <p>{producto.descripcion}</p>
              <img src={producto.avatar} alt={producto.nombre} width="80%" />
              <p>Precio: ${producto.precio}</p>

              <Link
                to={`/productos/${producto.categoria || "sin-categoria"}/${producto.id}`}
                state={{ producto }}
              >
                <button className="detalle-btn">Más detalles</button>
              </Link>

              {cantidad > 0 ? (
                <div className="selector-mini">
                  <button onClick={() => {
                    if (cantidad > 1) {
                      actualizarCantidad(producto.id, cantidad - 1);
                    } else {
                      eliminarDelCarrito(producto.id);
                    }
                  }}>−</button>

                  <span>{cantidad}</span>

                  <button onClick={() => agregarAlCarrito({ ...producto, cantidad: cantidad + 1 })}>+</button>
                </div>
              ) : (
                <button onClick={() => agregarAlCarrito(producto)}>Comprar</button>
              )}



            </li>
          );
        })}
      </ul>
    </main>
  );
}
