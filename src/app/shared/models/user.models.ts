export type { PageParams, PaginatedResponse } from './pagination.models';

export interface User {
  id: string;
  name: string;
  email: string;
  roles: string[];
}
