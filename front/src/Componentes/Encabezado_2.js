import React from "react";
import '../Componentes/CSS/Encabezado_2.css'
import perfil from '../img/foto_perfil.png'
import { useNavigate } from "react-router-dom";

const Encabezado_2 = (props) =>{

    const {nombre, handleCerrarSesion} = props

    return(
        <div className="contenedor_Encabezado_2">
            <div className="caja_Encabezado_2">
                <div className="fondo_Encabezado_2">

                </div>

                <div className="info_Encabezado_2">
                    <img src={perfil} alt=""/>
                    <p>{nombre}</p>
                    <button onClick={handleCerrarSesion}>Cerrar Sesion</button>
                </div>
            </div>
        </div>
    )
}

export default Encabezado_2