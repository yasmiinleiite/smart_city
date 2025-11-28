import { Routes, Route } from "react-router-dom";
import { Menu } from '../Componentes/Menu';
import { Inicial } from "../Paginas/Inicial";
import { Login } from "../Paginas/Login";
import Sensores from "../Paginas/Sensores";
import Ambientes from "../Paginas/Ambientes";

export function Rotas() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />

            <Route path="/inicial" element={<Inicial />}>
                <Route index element={<Menu />} />
            </Route>
            <Route path="/sensores" element={<Sensores />} />
            <Route path="/ambientes" element={<Ambientes />} />
        </Routes>
    );
}
