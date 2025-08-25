import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import '../Paginas/CSS/Perfil.css'
import Encabezado_2 from "../Componentes/Encabezado_2";
import Crear_post from "../Componentes/Crear_post";
import Btn_regresar from "../Componentes/Btn_regresar";

const Perfil = () => {

    //Obtener informacion del usuario
    const usuario = JSON.parse(localStorage.getItem("usuario"));


    //Cerrar Sesion
    const navigate = useNavigate();

    const handleCerrarSesion  = async () => {
        if(window.confirm('¿Seguro que desea cerrar su sesion?')){
            try{
                const res = await fetch('http://localhost:5000/cerrar_sesion', {
                    method:'POST',
                    credentials: 'include'
                })

                const result = await res.json()

                if(result.success){
                    alert('Sesion Cerrada')
                    
                    //Limpiar usuario del localStorage
                    localStorage.removeItem("usuario");

                    navigate('/iniciar_sesion');


                    window.onpageshow = function (evt) {
                        if(evt.persisted){
                            window.location.reload()
                        }
                    }
                }
                else{
                    alert('No se pudo cerrar sesion')
                }

            }
            catch(error){
                console.error(error)
            }
        }
    }


    //Crear Post

    const [contenido, setContenido] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!contenido) return alert("Escribe algo antes de subir el post");

        try {
            const res = await fetch('http://localhost:5000/crear_post', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id_usuario: usuario?.id_usuario, contenido }) 
            });

            const result = await res.json();

            if (result.success) {
                alert("Post creado!");
                setContenido(''); // Limpiar input
            } else {
                alert(result.message);
            }

        } catch (error) {
            console.error(error);
            alert("Error de conexión");
        }
    };

    return(
        <div className="contenedor_perfil">
            <Encabezado_2 
                nombre={usuario?.nombre}
                handleCerrarSesion = {handleCerrarSesion} 
            />
            <Crear_post
                handleSubmit = {handleSubmit}
                contenido = {contenido}
                setContenido = {setContenido}
            />
            <Btn_regresar/>
        </div>
    )
}

export default Perfil