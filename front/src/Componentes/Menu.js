import React from "react";
import '../Componentes/CSS/Menu.css'
import casa from '../img/inicio.png'
import lupa from '../img/lupa_2.png'
import campana from '../img/campana.png'
import correo from '../img/email.png'

const Menu = () => {
    return (
        <div className="contenedor_menu">
            <div className="caja_menu">
                <img src={casa} alt=""/>
                <img src={lupa} alt=""/>
                <img src={campana} alt=""/>
                <img src={correo} alt=""/>
            </div>
        </div>
    )
}

export default Menu