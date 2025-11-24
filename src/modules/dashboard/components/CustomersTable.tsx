import React from 'react';
import { Spinner } from '@/components/ui/spinner';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Pagination } from "@/components/ui/pagination";
import { useCustomersService } from '../services/dashboard.service';

interface CustomersTableProps {
    searchTerm: string;
    birthdayFilter: 'none' | 'this_week' | 'all';
    orderBy: 'none' | string;
    pagination: { pageIndex: number; pageSize: number };
    setPagination: React.Dispatch<React.SetStateAction<{ pageIndex: number; pageSize: number }>>;
}

export const CustomersTable: React.FC<CustomersTableProps> = ({ 
    searchTerm, 
    birthdayFilter, 
    orderBy,
    pagination,
    setPagination
}) => {
    const { customers, count, loading, error } = useCustomersService({
        pageIndex: pagination.pageIndex,
        pageSize: pagination.pageSize,
        searchTerm,
        birthdayFilter,
        orderBy,
    });

    const handlePageChange = (newPageIndex: number) => {
        setPagination((prev) => ({ ...prev, pageIndex: newPageIndex }));
    };

    if (error) {
        return <div>Error: {error.message}</div>;
    }

    const pageCount = count ? Math.ceil(count / pagination.pageSize) : 0;

    return (
        <div className="relative">
            {loading && (
                <div className="absolute inset-0 bg-gray-200/75 dark:bg-gray-800/75 flex justify-center items-center z-10 rounded-md">
                    <Spinner className="h-16 w-16 text-gray-600 dark:text-gray-200" />
                </div>
            )}
            <div className={`${loading ? 'opacity-50 pointer-events-none' : ''}`}>
                <div className="rounded-md border shadow-md">
                    <Table>
                        <TableHeader className="bg-gray-100 dark:bg-gray-800">
                            <TableRow>
                                <TableHead className="font-semibold text-base">Nombre</TableHead>
                                <TableHead className="font-semibold text-base">Compañía</TableHead>
                                <TableHead className="font-semibold text-base">Cumpleaños</TableHead>
                                <TableHead className="font-semibold text-base">Última Interacción</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {customers.length > 0 ? (
                                customers.map((customer) => (
                                    <TableRow key={customer.id}>
                                        <TableCell>{customer.full_name}</TableCell>
                                        <TableCell>{customer.company}</TableCell>
                                        <TableCell>{customer.birth_date_formatted}</TableCell>
                                        <TableCell>{customer.last_interaction_date}</TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-24 text-center">
                                        No results.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
                {pageCount > 1 && (
                    <Pagination
                        pageIndex={pagination.pageIndex}
                        pageCount={pageCount}
                        onPageChange={handlePageChange}
                    />
                )}
            </div>
        </div>
    );
};