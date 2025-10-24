import React from "react";
import atencion from "../assets/atencion.jpg";
import envio from "../assets/envio.jpg";
import especial from "../assets/especial.jpg"
import "./Servicios.css";

function Servicios() {
  return (
    <main className="main-container">
      <div className="servicios-container">
        <h1>Nuestros Servicios</h1>
        <p className="intro">
          En nuestra tienda de anime te ofrecemos mucho más que productos:
          brindamos una experiencia completa para todos los fans.
        </p>

        <div className="servicios-grid">
          <div className="servicio-card">
            <img
              src={atencion} 
              alt="Atención personalizada"
            />                          
            <h3>Atención Personalizada</h3>
            <p>
              Te ayudamos a encontrar las figuras, model kits o accesorios que
              buscás. ¡Consultanos!
            </p>
          </div>

          <div className="servicio-card">
            <img
              src={envio}
              alt="Envíos a todo el país"
            />
            <h3>Envíos a Todo el País</h3>
            <p>
              Comprá desde cualquier provincia. Hacemos envíos rápidos y
              seguros, con seguimiento y embalaje protector.
            </p>
          </div>

          <div className="servicio-card">
            <img
              src={especial}
              alt="Pedidos personalizados"
            />
            <h3>Pedidos Especiales</h3>
            <p>
              ¿Buscás una figura difícil de conseguir? La traemos para vos. 
              Hacemos pedidos exclusivos a Japón y EE.UU.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Servicios;
