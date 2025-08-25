import React, { useState } from "react";
import '../Componentes/CSS/Crear_post.css';

const Crear_post = (props) => {

    const {handleSubmit, contenido, setContenido} = props

    return (
        <div className="contenedor_crear">
            <div className="caja_crear">
                <p>Escribe un Post</p>
                <form className="formulario_crear" onSubmit={handleSubmit}>
                    <input 
                        type="text" 
                        value={contenido} 
                        onChange={(e) => setContenido(e.target.value)} 
                        placeholder="Escribe tu post..."
                    />
                    <button type="submit">Subir</button>
                </form>
            </div>
        </div>
    );
};

export default Crear_post;
