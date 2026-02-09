import { useSearchParams } from 'react-router-dom';
import { useMemo, useCallback } from 'react';

interface Filters {
  keyword: string;
  role?: string;
  
}

const DEFAULT_FILTERS: Filters = {
  keyword: '',
  role: '',
  // status: 'active',
};

export function useFiltersFromUrl() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo<Filters>(() => {
    const keyword = searchParams.get('keyword')?.trim() || DEFAULT_FILTERS.keyword;
    const role = searchParams.get('role') || DEFAULT_FILTERS.role;

    return { keyword, role };
  }, [searchParams]);

  const updateFilters = useCallback(
    (newFilters: Partial<Filters>, resetPage = true) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);

          Object.entries(newFilters).forEach(([key, value]) => {
            if (value === undefined || value === DEFAULT_FILTERS[key as keyof Filters]) {
              next.delete(key);
            } else {
                
              next.set(key, String(value));
            }
          });

          if (resetPage) {
            next.delete('page');
          }

          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  // Reset page khi filter thay đổi (trừ khi chỉ thay đổi page)
  // useEffect(() => { ... }, [filters]); // nếu cần tự động reset

  return [filters, updateFilters] as const;
}