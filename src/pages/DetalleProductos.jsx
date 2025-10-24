import { useEffect, useState } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import "./DetalleProductos.css";

const DetalleProducto = () => {
  const { id } = useParams();
  const location = useLocation();
  const { agregarAlCarrito } = useAppContext();

  const productoDesdeState = location.state?.producto;
  const [producto, setProducto] = useState(productoDesdeState || null);
  const [cargando, setCargando] = useState(!productoDesdeState);
  const [error, setError] = useState(null);
  const [cantidad, setCantidad] = useState(1);

  useEffect(() => {
    if (!productoDesdeState) {
      fetch(`https://68f6ea1df7fb897c6613fc11.mockapi.io/api/productos/${id}`)
        .then((res) => {
          if (!res.ok) throw new Error("Error al obtener el producto");
          return res.json();
        })
        .then((data) => setProducto(data))
        .catch((err) => setError(err.message))
        .finally(() => setCargando(false));
    }
  }, [id, productoDesdeState]);

  const aumentar = () => setCantidad((c) => c + 1);
  const disminuir = () => setCantidad((c) => (c > 1 ? c - 1 : 1));

  if (cargando) return <p className="detalle-mensaje">Cargando producto...</p>;
  if (error)
    return (
      <div className="detalle-mensaje">
        <p>Error: {error}</p>
        <Link to="/productos">
          <button>Volver</button>
        </Link>
      </div>
    );
  if (!producto)
    return (
      <div className="detalle-mensaje">
        <p>No se encontró el producto.</p>
        <Link to="/productos">
          <button>Volver</button>
        </Link>
      </div>
    );

  return (
    <main className="main-container">
      <div className="detalle-producto">
        {/* Columna izquierda: imagen */}
        <div className="detalle-imagen">
          <img src={producto.avatar} alt={producto.nombre} />
        </div>

        {/* Columna derecha: información */}
        <div className="detalle-info">
          <h2>{producto.nombre}</h2>
          <p className="descripcion">{producto.descripcion}</p>
          <p className="detalle">{producto.descripcionLarga}</p>
          <hr />
          <p className="precio">${producto.precio}</p>

          {/* Selector de cantidad y botón */}
          <div className="acciones">
            <div className="selector-cantidad">
              <button onClick={disminuir}>−</button>
              <span>{cantidad}</span>
              <button onClick={aumentar}>+</button>
            </div>

            <button
              className="btn-agregar"
              onClick={() => agregarAlCarrito({ ...producto, cantidad })}
            >
              Agregar al Carrito
            </button>
          </div>

          <Link to="/productos" className="btn-volver">
            Volver
          </Link>
        </div>
      </div>
    </main>
  );
};

export default DetalleProducto;


