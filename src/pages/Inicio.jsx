import React from 'react';
import './Inicio.css';

function Inicio() {
  return (
    <main className="main-container">
      <div className="inicio-container">
        <h1>Tienda de Anime en Argentina</h1>
        <h2>Todo lo que un verdadero fan necesita</h2>
        <hr />

        {/* Banner principal */}
        <img
          className="banner"
          src="https://www.clarin.com/img/2024/03/19/ZjUDco4Lb_1256x620__1.jpg"
          alt="Banner anime"
        />

        {/* Frase de bienvenida en dos párrafos */}
        <p className="bienvenida">
          Bienvenido a la tienda de anime en Argentina donde vas a encontrar todo lo que necesitas: figuras, Model Kit, Merchandising, accesorios y mucho más.
        </p>
        <p className="bienvenida">
          Nosotros somos una tienda de anime en Buenos Aires, pero llegamos a todas las provincias del país. Somos un anime shop Argentina con variedad de productos y pasión por lo que hacemos.
        </p>
      </div>
    </main>
  );
}

export default Inicio;
