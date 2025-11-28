import { useEffect, useState } from "react";
import api from "../services/api";
 
export function useAmbientes() {
    const [data, setData] = useState([]);
 
    useEffect(() => {
        api.get("/ambientes")
            .then((res) => setData(res.data))
            .catch((err) => console.error(err));
    }, []);
 
    return data;
}