import { useState } from "react";
import { Link } from "react-router-dom";
import Rodape from "../Componentes/Rodape";
import api from "../services/api";
import style from "../Paginas/Responsaveis.module.css";
import "../../src/index.css";

export default function responsaveis() {
  const [dados, setDados] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleClick = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get("/responsaveis");
      const data = response.data;

      // Se for array direto → usa
      // Se vier paginado → usa results
      setDados(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error(err);
      setError("Erro ao buscar dados");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={style.painel}>
      <main style={{ flex: 1 }}>
        <button onClick={handleClick} className={style.btn}>
          Carregar Dados
        </button>

        {loading && <p className={style.error}>Carregando...</p>}
        {error && <p className={style.error}>{error}</p>}

        <div className={style.cardsContainer}>
          {dados.map((item, index) => (
            <div className={style.card} key={index}>
              <h2 className={style.sensor}>Responsavel </h2>

              <p>
                <strong>Nome:</strong>{" "}
                <span className={style.colorSpan}>{item.nome}</span>
              </p>
            </div>
          ))}

          <Link to="/" className={style.back}>
            Voltar
          </Link>
        </div>
      </main>

      <Rodape />
    </div>
  );
}
