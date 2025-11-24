import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface FiltersBarProps {
    onSearchChange: (term: string) => void;
    onBirthdayFilterChange: (filter: 'none' | 'this_week' | 'all') => void;
    onOrderByChange: (orderBy: 'none' | string) => void;
}

export const FiltersBar: React.FC<FiltersBarProps> = ({ onSearchChange, onBirthdayFilterChange, onOrderByChange }) => {
    const [localSearchTerm, setLocalSearchTerm] = useState('');
    const [birthdayFilter, setBirthdayFilter] = useState<'none' | 'this_week' | 'all'>('none');
    const [orderBy, setOrderBy] = useState<'none' | string>('none');

    useEffect(() => {
        const handler = setTimeout(() => {
            onSearchChange(localSearchTerm);
        }, 300);

        return () => {
            clearTimeout(handler);
        };
    }, [localSearchTerm, onSearchChange]);

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setLocalSearchTerm(event.target.value);
    };

    const handleBirthdayFilterChange = (value: 'none' | 'this_week' | 'all') => {
        setBirthdayFilter(value);
        onBirthdayFilterChange(value);
    };

    const handleOrderByChange = (value: 'none' | string) => {
        setOrderBy(value);
        onOrderByChange(value);
    };

    return (
        <div className="flex flex-wrap items-end gap-4 p-4 rounded-lg shadow-md bg-white dark:bg-gray-700">
            <div className="flex flex-col gap-2">
                <label htmlFor="search-input" className="text-sm font-medium text-gray-700 dark:text-gray-200">Buscar</label>
                <Input 
                    id="search-input"
                    placeholder="Nombre, Compañía..." 
                    className="w-full sm:w-64"
                    value={localSearchTerm}
                    onChange={handleSearchChange}
                />
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="birthday-select" className="text-sm font-medium text-gray-700 dark:text-gray-200">Cumpleaños</label>
                <Select value={birthdayFilter} onValueChange={handleBirthdayFilterChange}>
                    <SelectTrigger id="birthday-select" className="w-full sm:w-[180px]">
                        <SelectValue placeholder="Filtrar por cumpleaños" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="none">Sin filtro</SelectItem>
                        <SelectItem value="this_week">Esta semana</SelectItem>
                        <SelectItem value="all">Todos</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="flex flex-col gap-2">
                <label htmlFor="order-by-select" className="text-sm font-medium text-gray-700 dark:text-gray-200">Ordenar por</label>
                <Select value={orderBy} onValueChange={handleOrderByChange}>
                    <SelectTrigger id="order-by-select" className="w-full sm:w-[180px]">
                        <SelectValue placeholder="Ordenar por" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="none">Sin ordenación</SelectItem>
                        <SelectItem value="full_name">Nombre</SelectItem>
                        <SelectItem value="company__name">Compañía</SelectItem>
                        <SelectItem value="birth_date">Cumpleaños</SelectItem>
                        <SelectItem value="interaction_date">Última Interacción</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
};