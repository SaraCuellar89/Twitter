import React from "react";
import '../Componentes/CSS/Encabezado.css'
import logo from '../img/logo.png'
import configuracion from '../img/configuracion.png'

const Encabezado = () => {
    return(
        <div className="contenedor_encabazado">

            <div className="caja_vacia_encabezado">

            </div>

            <div className="caja_encabazado">
                <img src={logo} alt=""/>
                <h2>Home</h2>
                
                <div>
                    <img src={configuracion} alt=""/>
                </div>
            </div>
        </div>
    )
}

export default Encabezado