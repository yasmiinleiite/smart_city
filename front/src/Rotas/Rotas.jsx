import { Routes, Route } from "react-router-dom";
import { Menu } from '../Componentes/Menu';
import { Inicial } from "../Paginas/Inicial";
import { Login } from "../Paginas/Login";
import Sensores from "../Paginas/Sensores";
import Ambientes from "../Paginas/Ambientes";
import Historico from "../Paginas/Historico";
import Responsaveis from "../Paginas/Responsaveis";
import Locais from "../Paginas/Locais";

export function Rotas() {
    return (
        <Routes>
            <Route path="/" element={<Inicial />} >
                <Route index element={<Menu />} />
            </Route>

            <Route path="/inicial" element={<Inicial />}>
                <Route index element={<Menu />} />
            </Route>
            <Route path="/sensores" element={<Sensores />} />
            <Route path="/ambientes" element={<Ambientes />} />
            <Route path="/historico" element={<Historico />} />
            <Route path="/responsaveis" element={<Responsaveis />} />
            <Route path="/locais" element={<Locais />} />
            <Route path="/login" element={<Login />} />
        </Routes>
    );
}
