import { useState, useCallback } from 'react';
import { FiltersBar } from '../components/FiltersBar';
import { CustomersTable } from '../components/CustomersTable';

export const Dashboard = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [birthdayFilter, setBirthdayFilter] = useState<'none' | 'this_week' | 'all'>('none');
    const [orderBy, setOrderBy] = useState<'none' | string>('none');
    const [pagination, setPagination] = useState({
        pageIndex: 0,
        pageSize: 10,
    });

    const handleSearchChange = useCallback((term: string) => {
        setSearchTerm(term);
        setPagination(prev => ({ ...prev, pageIndex: 0 }));
    }, [setSearchTerm, setPagination]);

    const handleBirthdayFilterChange = useCallback((filter: 'none' | 'this_week' | 'all') => {
        setBirthdayFilter(filter);
        setPagination(prev => ({ ...prev, pageIndex: 0 }));
    }, [setBirthdayFilter, setPagination]);

    const handleOrderByChange = useCallback((order: 'none' | string) => {
        setOrderBy(order);
        setPagination(prev => ({ ...prev, pageIndex: 0 }));
    }, [setOrderBy, setPagination]);

    return (
        <div className="p-4 md:p-8">
            <h1 className="text-2xl font-bold mb-4">Panel de Control de Clientes</h1>
            <div className="mb-6">
                <FiltersBar 
                    onSearchChange={handleSearchChange} 
                    onBirthdayFilterChange={handleBirthdayFilterChange}
                    onOrderByChange={handleOrderByChange}
                />
            </div>
            <CustomersTable 
                searchTerm={searchTerm} 
                birthdayFilter={birthdayFilter} 
                orderBy={orderBy}
                pagination={pagination}
                setPagination={setPagination}
            />
        </div>
    );
};

