import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import "./Carrito.css"; 

export default function Pagar() {
  const { usuario, cerrarSesion, carrito, vaciarCarrito } = useAppContext();
  const navigate = useNavigate();

  const total = carrito.reduce(
    (sum, producto) => sum + Number(producto.precio),
    0
  );

  const comprar = () => {
    alert("¡Compra realizada con éxito!");
    vaciarCarrito();
    navigate("/productos");
  };

  return (
    <main className="main-container carrito-container">
      {/* Datos del usuario */}
      <div className="usuario-info">
        <h2>Datos del usuario</h2>
        <div className="usuario-linea">
          <p><strong>Nombre:</strong> {usuario.nombre}</p>
          <p><strong>Email:</strong> {usuario.email}</p>
        
        <button className="btn-cerrar" onClick={cerrarSesion}>
          Cerrar sesión
        </button>
        </div>
      </div>

      <h1>Finalizar Compra</h1>
      <hr />

      {carrito.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <>
          <div className="carrito-tabla">
            {/* Encabezado igual al carrito */}
            <div className="carrito-row carrito-header">
              <span className="col-producto">Producto</span>
              <span className="col-descripcion">Descripción</span>
              <span className="col-precio">Precio</span>
              <span className="col-cantidad">Cantidad</span>
              <span className="col-subtotal">Subtotal</span>
            </div>
            <hr />

            {/* Productos */}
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
                  <span className="cantidad-num">1</span>
                </div>
                <span className="col-subtotal">
                  ${Number(producto.precio).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="total-carrito">
            <strong>Total: </strong>${Number(total).toFixed(2)}
          </div>

          <div className="botones-carrito">
            <button
              className="btn-vaciar"
              onClick={() => navigate("/productos")}
            >
              Seguir comprando
            </button>
            <button className="btn-pagar" onClick={comprar}>
              Confirmar y Pagar
            </button>
          </div>
        </>
      )}
    </main>
  );
}
