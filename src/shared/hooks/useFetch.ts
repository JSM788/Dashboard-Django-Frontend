import { useState, useEffect, useRef } from 'react';
import { api } from '../../config/api';
import { type AxiosRequestConfig } from 'axios';

interface PaginatedResponse<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}

const useFetch = <T>(url: string, options?: AxiosRequestConfig) => {
    const [data, setData] = useState<PaginatedResponse<T> | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const prevDataRef = useRef<string | null>(null);
    const optionsString = JSON.stringify(options);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const response = await api(url, options);
                const jsonString = JSON.stringify(response.data);
                if (jsonString !== prevDataRef.current) {
                    setData(response.data);
                    prevDataRef.current = jsonString;
                }
            } catch (e) {
                setError(e as Error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [url, optionsString]);

    return { data, loading, error };
};

export default useFetch;
