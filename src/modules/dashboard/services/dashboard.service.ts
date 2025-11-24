import useFetch from '@/shared/hooks/useFetch';
import { API_ROUTES } from '../../../config/api';
import type { Customer } from '@/types/customer';


interface FetchCustomersParams {
    pageIndex: number;
    pageSize: number;
    searchTerm: string;
    birthdayFilter: 'none' | 'this_week' | 'all';
    orderBy: 'none' | string;
}

interface UseCustomersServiceReturn {
    customers: Customer[];
    count: number;
    loading: boolean;
    error: Error | null;
}

export const useCustomersService = (params: FetchCustomersParams): UseCustomersServiceReturn => {
    const { pageIndex, pageSize, searchTerm, birthdayFilter, orderBy } = params;

    const buildApiUrl = () => {
        let url = `${API_ROUTES.customers}?page=${pageIndex + 1}&page_size=${pageSize}`;
        if (searchTerm) {
            url += `&search=${searchTerm}`;
        }
        if (birthdayFilter !== 'none') {
            url += `&birthday=${birthdayFilter}`;
        }
        if (orderBy !== 'none') {
            url += `&ordering=${orderBy}`;
        }
        return url;
    };

    const { data, loading, error } = useFetch<Customer>(buildApiUrl());

    return {
        customers: data?.results || [],
        count: data?.count || 0,
        loading,
        error,
    };
};