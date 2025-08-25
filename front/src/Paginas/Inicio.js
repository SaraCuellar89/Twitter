import React, { useEffect, useState } from "react";
import '../Paginas/CSS/Inicio.css'
import Encabezado from "../Componentes/Encabezado";
import Post from "../Componentes/Post";
import Boton_crear from "../Componentes/Boton_crear";
import Menu from "../Componentes/Menu";

const Inicio = () => {

  const [posts, setPosts] = useState([]); 
  const [error, setError] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch('http://localhost:5000/posts');

        const data = await res.json();
        setPosts(data);
      } 
      catch (error) {
        setError(error.message);
      } 
    };

    fetchPosts();
  }, []);

  return(
    <div className="contenedor_inicio">
      <Encabezado/>
      {posts.map((post) => (
        <Post
          key={post.id_usuario}
          nombre={post.nombre_usuario}
          texto={post.contenido}
        />
      ))}
      <Boton_crear/>
    </div>
  )
}

export default Inicio;
