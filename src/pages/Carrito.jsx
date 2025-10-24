import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import "./Carrito.css";

export default function Carrito() {
  const { carrito, vaciarCarrito, eliminarDelCarrito } = useAppContext();
  const navigate = useNavigate();

  const [cantidades, setCantidades] = useState({});

  // Inicializar cantidades a 1 para cada producto
  useEffect(() => {
    const inicial = {};
    carrito.forEach((p) => {
      inicial[p.id] = 1;
    });
    setCantidades(inicial);
  }, [carrito]);

  const incrementar = (id) => {
    setCantidades((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  const decrementar = (id) => {
    setCantidades((prev) => {
      const nuevaCantidad = (prev[id] || 0) - 1;

      // si baja a 0 o menos, eliminar producto del carrito
      if (nuevaCantidad <= 0) {
        eliminarDelCarrito(id);
        const actualizado = { ...prev };
        delete actualizado[id];
        return actualizado;
      }

      return { ...prev, [id]: nuevaCantidad };
    });
  };

  const irAPagar = () => {
    navigate("/pagar", { state: { carrito, cantidades } });
  };

  // Calcular subtotal y total
  const subtotalProducto = (producto) => producto.precio * (cantidades[producto.id] || 1);
  const total = carrito.reduce(
    (sum, producto) => sum + subtotalProducto(producto),
    0
  );

  return (
    <main className="main-container carrito-container">
      <h1>Carrito de Compras</h1>
      <hr />
      {carrito.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <>
          <div className="carrito-tabla">
            <div className="carrito-row carrito-header">
              <span className="col-producto">Producto</span>
              <span className="col-descripcion">Descripción</span>
              <span className="col-precio">Precio</span>
              <span className="col-cantidad">Cantidad</span>
              <span className="col-subtotal">Subtotal</span>
            </div>
            <hr />

            {carrito.map((producto) => (
              <div key={producto.id} className="carrito-row">
                <div className="col-producto">
                  <img src={producto.avatar} alt={producto.nombre} />
                </div>
                <span className="col-descripcion">{producto.nombre}</span>
                <span className="col-precio">
                  ${Number(producto.precio).toFixed(2)}
                </span>

                <div className="col-cantidad">
                  <button
                    onClick={() => decrementar(producto.id)}
                    className="cantidad-btn"
                  >
                    −
                  </button>
                  <span className="cantidad-num">
                    {cantidades[producto.id] || 1}
                  </span>
                  <button
                    onClick={() => incrementar(producto.id)}
                    className="cantidad-btn"
                  >
                    +
                  </button>
                </div>

                <span className="col-subtotal">
                  ${subtotalProducto(producto).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="total-carrito">
            <strong>Total: </strong>${total.toFixed(2)}
          </div>

          <div className="botones-carrito">
            <button className="btn-vaciar" onClick={vaciarCarrito}>
              Vaciar Carrito
            </button>
            <button className="btn-pagar" onClick={irAPagar}>
              Pagar
            </button>
          </div>
        </>
      )}
    </main>
  );
}
