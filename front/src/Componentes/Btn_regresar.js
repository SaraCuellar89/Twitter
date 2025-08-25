import React from "react";
import { Link } from 'react-router-dom';
import '../Componentes/CSS/Btn_regresar.css'
import flecha from '../img/flecha.png'

const Btn_regresar = () => {

    const ruta = '/posts'

    return(
        <div className="btn_regresar">
            <Link to={ruta}><img className="img_flecha" src={flecha} alt=""/></Link>
        </div>
    )
}

export default Btn_regresar