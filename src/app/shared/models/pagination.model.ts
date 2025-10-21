export interface Pagination<T> {
    data: T[];
    totalElements: number;
    totalPages: number;
    hasNext: boolean;
}