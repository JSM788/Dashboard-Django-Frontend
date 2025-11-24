import React from 'react';
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
    pageIndex: number;
    pageCount: number;
    onPageChange: (pageIndex: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ pageIndex, pageCount, onPageChange }) => {
    const handlePrevious = () => {
        onPageChange(Math.max(0, pageIndex - 1));
    };

    const handleNext = () => {
        onPageChange(Math.min(pageCount - 1, pageIndex + 1));
    };

    const renderPageNumbers = () => {
        const pageNumbers = [];
        const maxPagesToShow = 5; // Number of page buttons to show (e.g., 1 ... 4 5 [6] 7 8 ... 10)

        // Always show the first page
        if (pageCount > 0) {
            pageNumbers.push(
                <Button
                    key={0}
                    variant={0 === pageIndex ? "outline" : "ghost"}
                    size="sm"
                    onClick={() => onPageChange(0)}
                >
                    1
                </Button>
            );
        }

        if (pageCount <= maxPagesToShow + 2) { // If total pages are few, show all of them
            for (let i = 1; i < pageCount - 1; i++) {
                pageNumbers.push(
                    <Button
                        key={i}
                        variant={i === pageIndex ? "outline" : "ghost"}
                        size="sm"
                        onClick={() => onPageChange(i)}
                    >
                        {i + 1}
                    </Button>
                );
            }
        } else { // Show compact pagination
            const startPage = Math.max(1, pageIndex - Math.floor(maxPagesToShow / 2));
            const endPage = Math.min(pageCount - 2, pageIndex + Math.floor(maxPagesToShow / 2));

            if (startPage > 1) {
                pageNumbers.push(
                    <span key="ellipsis-start" className="px-2">...</span>
                );
            }

            for (let i = startPage; i <= endPage; i++) {
                pageNumbers.push(
                    <Button
                        key={i}
                        variant={i === pageIndex ? "outline" : "ghost"}
                        size="sm"
                        onClick={() => onPageChange(i)}
                    >
                        {i + 1}
                    </Button>
                );
            }

            if (endPage < pageCount - 2) {
                pageNumbers.push(
                    <span key="ellipsis-end" className="px-2">...</span>
                );
            }
        }

        // Always show the last page (if there's more than one page)
        if (pageCount > 1) {
            pageNumbers.push(
                <Button
                    key={pageCount - 1}
                    variant={pageCount - 1 === pageIndex ? "outline" : "ghost"}
                    size="sm"
                    onClick={() => onPageChange(pageCount - 1)}
                >
                    {pageCount}
                </Button>
            );
        }
        
        return pageNumbers;
    };

    return (
        <div className="flex items-center justify-center space-x-2 py-4">
            <Button
                variant="outline"
                size="sm"
                onClick={handlePrevious}
                disabled={pageIndex === 0}
            >
                <ChevronLeft className="h-4 w-4" />
            </Button>
            {renderPageNumbers()}
            <Button
                variant="outline"
                size="sm"
                onClick={handleNext}
                disabled={pageIndex >= pageCount - 1}
            >
                <ChevronRight className="h-4 w-4" />
            </Button>
        </div>
    );
};
