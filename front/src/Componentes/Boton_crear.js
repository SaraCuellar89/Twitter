import React from "react";
import { Link } from 'react-router-dom';
import '../Componentes/CSS/Boton_crear.css'
import pluma from '../img/pluma.png'

const Boton_crear = () =>{

    const ruta = '/perfil'

    return(
        <div className="contenedor_btn_crear">
            <Link to={ruta}><img className="img_btn_crear" src={pluma} alt=""/></Link>
        </div>
    )
}

export default Boton_crear