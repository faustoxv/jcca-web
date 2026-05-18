import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { PageParams, PaginatedResponse, User } from '../../shared/models/user.models';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/api/users`;

  getAll(params: PageParams = { pageSize: 10, pageIndex: 0 }) {
    const query = new HttpParams()
      .set('pageSize', params.pageSize ?? 10)
      .set('pageIndex', params.pageIndex ?? 0);
    return this.http.get<PaginatedResponse<User>>(this.base, { params: query });
  }
}
