import { useState } from "react";
import { Link } from "react-router-dom";
import Rodape from "../Componentes/Rodape";
import api from "../services/api";


import style from "../Paginas/Sensores.module.css";
import "../../src/index.css";

export default function Sensores() {
  const [dados, setDados] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleClick = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get("/sensores"); 
      const data = response.data;
      console.log(data);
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
              <h2 className={style.sensor}>Sensor </h2>

              <p>
                <strong>Sensor:</strong>{" "}
                <span className={style.colorSpan}>{item.sensor}</span>
              </p>

              <p>
                <strong>Tipo:</strong>{" "}
                <span className={style.colorSpan}>{item.mac_address}</span>
              </p>

              <p>
                <strong>Unidade:</strong>{" "}
                <span className={style.colorSpan}>{item.unidade_medida}</span>
              </p>

              <p>
                <strong>Latitude:</strong>{" "}
                <span className={style.colorSpan2}>{item.latitude}</span>
              </p>

              <p>
                <strong>Longitude:</strong>{" "}
                <span className={style.colorSpan2}>{item.longitude}</span>
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span className={style.colorSpan2}>{item.status.toString()}</span>
              </p>

              <p>
                <strong>Ambiente:</strong>{" "}
                <span className={style.colorSpan2}>{item.ambiente}</span>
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
