import { useEffect, useState } from "react";
import api from "../services/api";
 
export function useHistorico() {
    const [data, setData] = useState([]);
 
    useEffect(() => {
        api.get("/historico/")
            .then((res) => setData(res.data))
            .catch((err) => console.error(err));
    }, []);
 
    return data;
}