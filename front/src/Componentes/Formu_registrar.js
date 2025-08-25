import React from "react";
import { Link } from 'react-router-dom';

const Formu_registrar = (props) =>{

    const {handleSubmit, nombre, setNombre, correo, setCorreo} = props

    const ruta = '/'

    return(
        <div className="contenedor_inicio_sesion">
            <h1>Registrarse</h1>
            <form className="formu_inicio_sesion" onSubmit={handleSubmit}>
                <input type="text" value={nombre}  onChange={(e) => setNombre(e.target.value)} placeholder="username" required/>
                <input type="email" value={correo}  onChange={(e) => setCorreo(e.target.value)} placeholder="gmail" required/>

                <button type="submit">Registrar</button>
                <Link to={ruta}><p>Inicio</p></Link>
            </form>
        </div>
    )
}

export default Formu_registrar