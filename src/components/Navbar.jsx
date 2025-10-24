import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { FaShoppingCart } from 'react-icons/fa';
import "./Navbar.css";

function Navbar() {
  const { isAuthenticated, usuario, carrito, cerrarSesion } = useAppContext();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <ul className="nav-list">
          <li>
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? "activo" : ""}
            >
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/productos" 
              className={({ isActive }) => isActive ? "activo" : ""}
            >
              Productos
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/servicios" 
              className={({ isActive }) => isActive ? "activo" : ""}
            >
              Servicios
            </NavLink>
          </li>
        </ul>

        <div className="nav-right">
          <NavLink to="/carrito" className="cart-icon">
            <FaShoppingCart size={24} />
            {carrito.length > 0 && <span className="cart-count">{carrito.length}</span>}
          </NavLink>

          {isAuthenticated ? (
            <>
              <span className="user-name">Hola, {usuario.nombre}</span>
              <button className="btn-cerrar" onClick={cerrarSesion}>Cerrar Sesión</button>
            </>
          ) : (
            <NavLink to="/iniciar-sesion" className="btn-login">Iniciar Sesión</NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;



