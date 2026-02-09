import { useMemo } from "react";

type PaginationOptions = {
    totalItems: number;
    pageSize: number;
    currentPage: number;
    siblingCount?: number;
};

export function usePagination({
    totalItems,
    pageSize,
    currentPage,
    siblingCount = 1,
}: PaginationOptions) {
    const totalPages = Math.ceil(totalItems / pageSize);

    const paginationRange = useMemo(()=>{
        const totalPageNumbers = siblingCount *2 +3;
        if (totalPages <= totalPageNumbers) {
            return Array.from({ length: totalPages }, (_, index) => index + 1);
        }

        const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
        const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

        const shouldShowLeftDots = leftSiblingIndex > 2;
        const shouldShowRightDots = rightSiblingIndex < totalPages - 1;

        const firstPageIndex = 1;
        const lastPageIndex = totalPages;

        if (!shouldShowLeftDots && shouldShowRightDots) {
            const leftItemCount = 3 + 2 * siblingCount;
            const leftRange = Array.from({ length: leftItemCount }, (_, index) => index + 1);
            return [...leftRange, '...', totalPages];
        }
        if (shouldShowLeftDots && !shouldShowRightDots) {
            const rightItemCount = 3 + 2 * siblingCount;
            const rightRange = Array.from(
                { length: rightItemCount },
                (_, index) => totalPages - rightItemCount + 1 + index
            );
            return [firstPageIndex, '...', ...rightRange];
        }
        if (shouldShowLeftDots && shouldShowRightDots) {
            const middleRange = Array.from(
                { length: rightSiblingIndex - leftSiblingIndex + 1 },
                (_, index) => leftSiblingIndex + index
            );
            return [firstPageIndex, '...', ...middleRange, '...', lastPageIndex];
        }
        return [];
    },[totalPages, currentPage, siblingCount]);

    return {
        totalPages,
        paginationRange,

        hasPrev: currentPage > 1,
        hasNext: currentPage < totalPages,

        showingFrom: totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1,
        showingTo: Math.min(currentPage * pageSize, totalItems),
    }
}