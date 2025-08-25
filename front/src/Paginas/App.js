import React from "react";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import Inicio from "./Inicio";
import Perfil from "./Perfil";
import Registro from "./Registro";
import Iniciar_sesion from "./Iniciar_sesion";
import Principal from "./Principal";

const App=()=>(

        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Principal/>}/>
                <Route path="/posts" element={<Inicio/>}/>
                <Route path="/perfil" element={<Perfil/>}/>
                <Route path="/registrar" element={<Registro/>}/>
                <Route path="/iniciar_sesion" element={<Iniciar_sesion/>}/>
            </Routes>
        </BrowserRouter>

)

export default App