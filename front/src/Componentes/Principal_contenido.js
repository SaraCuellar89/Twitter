import React from "react";
import { Link } from 'react-router-dom';
import '../Componentes/CSS/Principal_contenido.css'
import logo from '../img/logo.png'

const Principal_contenido = () => {

    const ruta1 = '/iniciar_sesion'
    const ruta2 = '/registrar'

    return(
        <div className="contenedor_princial_contenido">
            <img src={logo} alt=""/>
            <h1>¿Ya tienes una cuenta?</h1>
            <Link to={ruta1}><button className="btn_princial_contenido">Iniciar Sesion</button></Link>
            <Link to={ruta2}><button className="btn_princial_contenido">Registrarse</button></Link>
        </div>
    )
}

export default Principal_contenido