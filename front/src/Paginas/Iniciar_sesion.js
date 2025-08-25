import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import '../Paginas/CSS/Iniciar_sesion.css'
import Formu_inicio_sesion from "../Componentes/Formu_inicio_sesion";

const Iniciar_sesion = () =>{


    const [nombre, setNombre] = useState('')
    const [correo, setCorreo] = useState('')

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault()

        const userData = {
            nombre, correo
        }

        try {
            const res = await fetch('http://localhost:5000/iniciar_sesion', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify(userData)
            });

            const result = await res.json();

            if (result.success) {
                localStorage.setItem("usuario", JSON.stringify(result.data)); //Exportar datos del usuario

                alert(result.message);

                navigate('/perfil');
            } 
            else {
                alert(result.message);
                navigate('/registrar');
            }

        } catch (error) {
            console.error(error);
            alert("Error de conexión");
        }
    }

    return(
        <div className="contenedor_iniciar_sesion">
            <Formu_inicio_sesion
                nombre = {nombre}
                setNombre = {setNombre}
                correo = {correo}
                setCorreo = {setCorreo}
                handleSubmit = {handleSubmit}
            />
        </div>
    )
}

export default Iniciar_sesion