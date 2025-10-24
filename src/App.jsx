import React, { useState } from "react";
import Inicio from './pages/Inicio'
import Servicios from './pages/Servicios'
import Navbar from './components/Navbar'
import Productos from './pages/Productos'
import ProductoDetalle from './pages/DetalleProductos'
import Pagar from "./pages/Pagar";
import RutaProtegida from "./pages/RutaProtegida";
import IniciarSesion from "./pages/IniciarSesion";
import Footer from './pages/Footer'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Carrito from "./pages/Carrito";

function App() {

  return (
    <AppProvider>
      {/* 🔹 Contenedor principal flex */}
      <div className="app-container">
        <Navbar />
        <main className="main-container">
          <Routes>
            <Route path='/' element={<Inicio />} />
            <Route path='/servicios' element={<Servicios />} />
            <Route path='/productos' element={<Productos />} />
            <Route path='/productos/:id' element={<ProductoDetalle />} />
            <Route path='/productos/:categoria/:id' element={<ProductoDetalle />} />
            <Route path="/iniciar-sesion" element={<IniciarSesion />      
              }              
            />
            <Route path="/carrito" element={<Carrito />} />

            <Route path="/pagar" element={ <RutaProtegida>
                  <Pagar  />
                </RutaProtegida>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </AppProvider>
  )
}

export default App