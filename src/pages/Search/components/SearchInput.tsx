import { useEffect, useState } from 'react'
import { useDebounce } from '../../../hooks/useDebounce';
import { SearchIcon, SearchInputField, SearchInputWrapper } from '../SearchPage.style';

interface SearchInputProps {
    searchTerm?: string;
    onSearch: (keyword: string) => void;
}

const SearchInput = ({ searchTerm = "", onSearch }: SearchInputProps) => {
    const [search, setSearch] = useState(searchTerm);
    const debounceSearch = useDebounce(search, 300);

    useEffect(() => {
        onSearch(debounceSearch);
    }, [debounceSearch, onSearch]);
    return (
        <SearchInputWrapper>
            <SearchIcon>🔍</SearchIcon>
            <SearchInputField
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                type="search" // giúp hiển thị nút clear trên mobile
            />
        </SearchInputWrapper>
    )
}

export default SearchInput