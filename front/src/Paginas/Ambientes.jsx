import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Rodape from "../Componentes/Rodape";
import api from "../services/api";
import style from "./Ambientes.module.css";
import "../../src/index.css";


export default function Ambientes() {
  // Debug da autenticação
  useEffect(() => {
    console.log("Verificando autenticação...");
    console.log("Access Token:", localStorage.getItem("access"));
    console.log("Refresh Token:", localStorage.getItem("refresh"));
    
    const token = localStorage.getItem("access");
    if (!token) {
      console.log("SEM TOKEN - Redirecionando para login");
    } else {
      console.log("TOKEN PRESENTE - Autenticado");
    }
  }, []);
  
  const [dados, setDados] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleClick = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get("/ambientes"); 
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
              <h2 className={style.sensor}>Sensor {item.sensor}</h2>

              <p>
                <strong>Local:</strong>{" "}
                <span className={style.colorSpan}>{item.local}</span>
              </p>

              <p>
                <strong>Descricao:</strong>{" "}
                <span className={style.colorSpan}>{item.descricao}</span>
              </p>

              <p>
                <strong>Responsavel:</strong>{" "}
                <span className={style.colorSpan2}>{item.responsavel}</span>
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
