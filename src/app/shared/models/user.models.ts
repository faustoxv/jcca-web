export interface User {
  id: string;
  name: string;
  email: string;
  roles: string[];
}

export interface PaginatedResponse<T> {
  items: T[];
  totalCount: number;
  pageIndex: number;
  pageSize: number;
}

export interface PageParams {
  pageSize?: number;
  pageIndex?: number;
}
