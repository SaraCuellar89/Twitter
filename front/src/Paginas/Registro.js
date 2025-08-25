import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import '../Paginas/CSS/Iniciar_sesion.css'
import Formu_registrar from "../Componentes/Formu_registrar";

const Registro = () =>{


    const [nombre, setNombre] = useState('')
    const [correo, setCorreo] = useState('')

    const navigate = useNavigate();
    

    const handleSubmit = async (e) => {
        e.preventDefault();

        const userData = {
            nombre, correo
        }

        try {
            const res = await fetch('http://localhost:5000/registrar', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });

            const result = await res.json();

            if (result.success) {
                alert(result.message);
                navigate('/iniciar_sesion');
            } else {
                alert(result.message);
            }
        } catch (error) {
            console.error(error);
            alert("Error de conexión");
        }
    }

    return(
        <div className="contenedor_iniciar_sesion">
            <Formu_registrar
                nombre = {nombre}
                setNombre = {setNombre}
                correo = {correo}
                setCorreo = {setCorreo}
                handleSubmit = {handleSubmit}    
            />
        </div>
    )
}

export default Registro