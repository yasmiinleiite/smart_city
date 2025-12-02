import estilo from "./Menu.module.css";
import { Link } from "react-router-dom";

export function Menu() {
  return (
    <nav className={estilo.menuGrid}>
      <Link to='/inicial' className={estilo.menuItem}>
        Inicial
      </Link>
      <Link to='/ambientes' className={estilo.menuItem}>
        Ambientes
      </Link>
      <Link to= '/sensores' className={estilo.menuItem}>
        Sensores
      </Link>
      <Link to='/historico' className={estilo.menuItem}>
        Histórico
      </Link>
      <Link to='/responsaveis' className={estilo.menuItem}>
        Responsaveis
      </Link>
      <Link to='/locais' className={estilo.menuItem}>
        Locais
      </Link>
    </nav>
  );
}
