import React, { useState } from "react";
import { Link } from 'react-router-dom';
import '../Componentes/CSS/Formu_inicio_sesion.css'

const Formu_inicio_sesion = (props) =>{

    const {handleSubmit, nombre, setNombre, correo, setCorreo} = props
    
    const ruta = '/'

    return(
        <div className="contenedor_inicio_sesion">
            <h1>Iniciar Sesion</h1>
            <form className="formu_inicio_sesion" onSubmit={handleSubmit}>
                <input type="text" value={nombre}  onChange={(e) => setNombre(e.target.value)} placeholder="username" required/>
                <input type="email" value={correo}  onChange={(e) => setCorreo(e.target.value)} placeholder="gmail" required/>

                <button type="submit">Entrar</button>
            </form>
            <Link to={ruta}><p>Inicio</p></Link>
        </div>
    )
}

export default Formu_inicio_sesion