export interface PageParams {
  pageSize?: number;
  pageIndex?: number;
  filter?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  params: PageParams;
}
