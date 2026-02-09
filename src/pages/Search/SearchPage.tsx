import {  useCallback, useMemo } from "react";
import { fetchUsers } from "../../features/search/api/search-mock-api"; // ← make sure this one accepts params
import SearchInput from "./components/SearchInput";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { FilterLabel, LoadingText, NoResults, PageContainer, RoleFilterWrapper, RoleSelect, Title, TotalInfo, UserItem, UserList, UserMeta, UserName } from "./SearchPage.style";
import { useFiltersFromUrl } from "../../hooks/useFilterUrl";
import { usePagination } from "../../hooks/usePagination";
import { PaginationControls } from "./components/PaginationControl";

// Better to define expected response shape
interface User {
  id: string | number;
  name: string;
  email: string;
  role: string;
}

interface SearchResponse {
  data: User[];
  total: number;
}

// If your API accepts params like this:
interface SearchParams {
  keyword: string;
  page: number;
  pageSize: number;
}

const Highlight = ({ text, query }: { text: string; query: string }) => {
  if (!query.trim()) return <span>{text}</span>;

  const regex = new RegExp(`(${query})`, "gi");
  const parts = text.split(regex);

  return (
    <span>
      {parts.map((part, i) =>
        regex.test(part) ? <mark key={i}>{part}</mark> : part
      )}
    </span>
  );
};

const SearchPage = () => {

  const [searchParams, setSearchParams] = useSearchParams();

  //filter
  const [filters, updateFilters] = useFiltersFromUrl();
  const { keyword, role } = filters;
  const page = Math.max(1, Number(searchParams.get("page") || "1")); 
  const pageSize = 10;


  const queryMemo = useMemo(() => ["users", keyword, role, page, pageSize], [keyword, role, page]);
  const { data, isLoading, isFetching, error } = useQuery<SearchResponse>({
    queryKey: queryMemo,

    queryFn: () =>
      fetchUsers({
        queryKey: queryMemo,
      }),

    staleTime: 2 * 60 * 1000, // 2 minutes - adjust according to your needs
    gcTime: 5 * 60 * 1000, // 5 minutes (previously called cacheTime)
    placeholderData: (prev) => prev, // keepPreviousData behavior
  });

  const total = data?.total ?? 0;
  
  

  const {
    paginationRange,
    totalPages,
    showingFrom,
    showingTo,
    hasNext,
    hasPrev,
  } = usePagination({
    totalItems: total,
    pageSize,
    currentPage: page,
    siblingCount: 1,
  });

  

  





  const handleSearch = useCallback((newKeyword: string) => {
    const trimKeyword = newKeyword?.trim();
    if (trimKeyword === keyword.trim()) return;
    updateFilters({ keyword: trimKeyword });
    
  }, [keyword, updateFilters]);

  const handleRoleChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    const newRole = e.target.value || undefined;
    updateFilters({ role: newRole });
  }, [updateFilters]);

  const handlePageChange = useCallback((newPage: number) => {
    if (newPage < 1 || newPage === page) return;


    setSearchParams((prev) => {
      if (newPage === 1) prev.delete("page");
      else prev.set("page", newPage.toString());

      return prev;
    }, { replace: true });

    

  }, [page,setSearchParams]);




  if (error) {
    return <div>Error fetching users: {String(error)}</div>;
  }

  
  // const hasNext = page * pageSize < total;
  // const hasPrev = page > 1;

  return (
    <PageContainer>
      <Title>Search Users</Title>

      <RoleFilterWrapper>
        <FilterLabel htmlFor="roleFilter">Filter by Role:</FilterLabel>
        <RoleSelect
          id="roleFilter"
          value={role || ""}
          onChange={handleRoleChange}
        >
          <option value="">All</option>
          <option value="admin">Administrator</option>
          <option value="user">User</option>
          <option value="guest">Guest</option>
        </RoleSelect>
      </RoleFilterWrapper>

      <SearchInput searchTerm={keyword} onSearch={handleSearch} />

      {(isLoading || isFetching) && (
        <LoadingText>
          {isLoading ? "Loading users..." : "Updating..."}
        </LoadingText>
      )}

      {data && (
        <>
          <TotalInfo>
            Total users: <strong>{total}</strong>
            {keyword && ` for "${keyword}"`}
          </TotalInfo>

          {data.data.length === 0 ? (
            <NoResults>No users found for "{keyword}"</NoResults>
          ) : (
            <UserList>
              {data.data.map((user) => (
                <UserItem key={user.id}>
                  <UserName>
                    <Highlight text={user.name} query={keyword} />
                  </UserName>
                  <UserMeta>
                    {user.email} • {user.role === "admin" ? "Administrator" : user.role === "user" ? "User" : "Guest"}
                  </UserMeta>
                </UserItem>
              ))}
            </UserList>
          )}

          {/* {total > 0 && (
            <Pagination>
              <PageButton
                disabled={!hasPrev || isFetching}
                onClick={() => handlePageChange(page - 1)}
              >
                Previous
              </PageButton>

              <PageInfo>Page {page}</PageInfo>

              <PageButton
                disabled={!hasNext || isFetching}
                onClick={() => handlePageChange(page + 1)}
              >
                Next
              </PageButton>
            </Pagination>
          )} */}

          {total > 0 && (
            <PaginationControls
              currentPage={page}
              onPageChange={handlePageChange}
              totalPages={totalPages}
              hasPrev={hasPrev}
              hasNext={hasNext}
              paginationRange={paginationRange}
              showingFrom={showingFrom}
              showingTo={showingTo}
              totalItems={total}
            />
          )}
        </>
      )}
    </PageContainer>
  );
};

export default SearchPage;