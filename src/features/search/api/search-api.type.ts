export interface SearchParams {
    keyword?: string;
    role?: 'admin' | 'user' | 'guest';
    page: number;
    pageSize: number;
}

export interface SearchResponse<T> {
    data: T[];
    total: number;
}