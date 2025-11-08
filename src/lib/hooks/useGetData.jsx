import { useEffect, useState } from "react";

const useGetData = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await fetch("/data.json");
            const result = await response.json();
            setData(result);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        fetchData();
    }, []);

    return { data, loading, error };
}

export default useGetData;
