import React, { createContext, useContext, useState, useEffect } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [usuario, setUsuario] = useState({ nombre: "", email: "" });

  // Cargar carrito desde localStorage
  const [carrito, setCarrito] = useState(() => {
    const stored = localStorage.getItem("carrito");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  // Funciones del carrito
  const agregarAlCarrito = (producto) => {
    setCarrito((prev) => {
      const existe = prev.find((p) => p.id === producto.id);

      if (existe) {
        // Si se pasa cantidad explícita, usarla
        if (producto.cantidad !== undefined) {
          if (producto.cantidad <= 0) return prev.filter(p => p.id !== producto.id);
          return prev.map(p =>
            p.id === producto.id ? { ...p, cantidad: producto.cantidad } : p
          );
        }
        // Si no, sumar 1
        return prev.map(p =>
          p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p
        );
      }

      // Nuevo producto
      return [...prev, { ...producto, cantidad: producto.cantidad || 1 }];
    });
  };

  const actualizarCantidad = (productoId, cantidad) => {
    setCarrito(prev => {
      if (cantidad <= 0) return prev.filter(p => p.id !== productoId);
      return prev.map(p =>
        p.id === productoId ? { ...p, cantidad } : p
      );
    });
  };

  const eliminarDelCarrito = (productoId) => {
    setCarrito((prev) => prev.filter((p) => p.id !== productoId));
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  const subtotal = carrito.reduce((sum, p) => sum + p.precio * p.cantidad, 0);

  const cerrarSesion = () => {
    setIsAuthenticated(false);
    setUsuario({ nombre: "", email: "" });
    vaciarCarrito();
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        setIsAuthenticated,
        usuario,
        setUsuario,
        cerrarSesion,
        carrito,
        agregarAlCarrito,
        actualizarCantidad,
        eliminarDelCarrito,
        vaciarCarrito,
        subtotal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext debe usarse dentro de AppProvider");
  return context;
}
