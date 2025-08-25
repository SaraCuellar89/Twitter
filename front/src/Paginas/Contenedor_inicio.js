import React, { useEffect, useState } from "react";
import Pagina from "../Componentes/Page";

const contenedor_inicio = () => {
    const[data, setData] = useState([])

    useEffect(() => {

        const fetchPersonajes = async () => {
            try{
                let res = await fetch('http://localhost:8000/api/info')
                let datos = await res.json();
                
                setData(datos)

            }
            catch(error){
                console.error('El error es: ', error)
            }
        }

        fetchPersonajes()

    }, [])


    return(
        <Pagina
            data={data}
        />
    )
}

export default contenedor_inicio
