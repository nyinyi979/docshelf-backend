export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data: T;
}
export interface PaginatedResponse<T> {
  statusCode: number;
  message: string;
  data: T[];
  total: number;
  page: number;
  perPage: number;
}
export interface PaginationQuery {
  page: number;
  perPage: number;
}
