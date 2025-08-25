import React from "react";
import '../Componentes/CSS/Posts.css'
import perfil from '../img/foto_perfil.png'

const Post = (props) =>{

    const {nombre, texto} = props

    return(
        <div className="contenedor_post">
            <div className="caja_post">
                <div className="caja_info_post">
                    <img src={perfil} alt=""/>
                    <p>{nombre}</p>
                </div>

                <p>{texto}</p>

            </div>
        </div>
    )
}

export default Post