import { useEffect, useState } from "react";
import api from "../services/api";
 
export function useResponsaveis() {
    const [data, setData] = useState([]);
 
    useEffect(() => {
        api.get("/responsaveis/")
            .then((res) => setData(res.data))
            .catch((err) => console.error(err));
    }, []);
 
    return data;
}