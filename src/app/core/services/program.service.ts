import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import {
  ConfiguredDataElement,
  ConfiguredDataElementsResponse,
  CreateProgramPayload,
  UpdateProgramPayload,
  Location,
  LocationsResponse,
  Program,
  ProgramDetail,
  ProgramsResponse,
  ProgramType,
  ProgramTypesResponse,
  ResponseTaxonomy,
  ResponseTaxonomiesResponse,
  SituationTaxonomy,
  SituationTaxonomiesResponse,
  SubstantiveArea,
  SubstantiveAreasResponse,
} from '../../shared/models/program.models';
import { PageParams } from '../../shared/models/pagination.models';

@Injectable({ providedIn: 'root' })
export class ProgramService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // ── Programs ──────────────────────────────────────────────────────────────

  getPrograms(
    params: PageParams = { pageSize: 10, pageIndex: 0, filter: '' },
    programTypeId?: string,
  ) {
    let httpParams = this.toHttpParams(params);
    if (programTypeId) httpParams = httpParams.set('programTypeId', programTypeId);
    return this.http.get<ProgramsResponse>(`${this.apiUrl}/api/programs`, { params: httpParams });
  }

  getProgramById(id: string) {
    return this.http.get<ProgramDetail>(`${this.apiUrl}/api/programs/${id}`);
  }

  createProgram(payload: CreateProgramPayload) {
    return this.http.post<Program>(`${this.apiUrl}/api/programs`, payload);
  }

  updateProgram(payload: UpdateProgramPayload) {
    return this.http.put<Program>(`${this.apiUrl}/api/programs`, payload);
  }

  deleteProgram(id: string) {
    return this.http.delete<void>(`${this.apiUrl}/api/programs/${id}`);
  }

  // ── Locations ─────────────────────────────────────────────────────────────

  getLocations() {
    return this.http.get<LocationsResponse>(`${this.apiUrl}/api/locations`);
  }

  // ── Program Types ─────────────────────────────────────────────────────────

  getProgramTypes() {
    return this.http.get<ProgramTypesResponse>(`${this.apiUrl}/api/program-types`);
  }

  getProgramTypeById(id: string) {
    return this.http.get<ProgramType>(`${this.apiUrl}/api/program-types/${id}`);
  }

  createProgramType(payload: Omit<ProgramType, 'id'>) {
    return this.http.post<ProgramType>(`${this.apiUrl}/api/program-types`, payload);
  }

  updateProgramType(payload: ProgramType) {
    return this.http.put<ProgramType>(`${this.apiUrl}/api/program-types`, payload);
  }

  deleteProgramType(id: string) {
    return this.http.delete<void>(`${this.apiUrl}/api/programs-types/${id}`);
  }

  // ── Situation Taxonomies ──────────────────────────────────────────────────

  getSituationTaxonomies() {
    return this.http.get<SituationTaxonomiesResponse>(`${this.apiUrl}/api/situation-taxonomies`);
  }

  getSituationTaxonomyById(id: string) {
    return this.http.get<SituationTaxonomy>(`${this.apiUrl}/api/situation-taxonomies/${id}`);
  }

  createSituationTaxonomy(payload: Omit<SituationTaxonomy, 'id'>) {
    return this.http.post<SituationTaxonomy>(`${this.apiUrl}/api/situation-taxonomies`, payload);
  }

  updateSituationTaxonomy(payload: SituationTaxonomy) {
    return this.http.put<SituationTaxonomy>(`${this.apiUrl}/api/situation-taxonomies`, payload);
  }

  deleteSituationTaxonomy(id: string) {
    return this.http.delete<void>(`${this.apiUrl}/api/situation-taxonomies/${id}`);
  }

  // ── Response Taxonomies ───────────────────────────────────────────────────

  getResponseTaxonomies() {
    return this.http.get<ResponseTaxonomiesResponse>(`${this.apiUrl}/api/response-taxonomies`);
  }

  getResponseTaxonomyById(id: string) {
    return this.http.get<ResponseTaxonomy>(`${this.apiUrl}/api/response-taxonomies/${id}`);
  }

  createResponseTaxonomy(payload: Omit<ResponseTaxonomy, 'id'>) {
    return this.http.post<ResponseTaxonomy>(`${this.apiUrl}/api/response-taxonomies`, payload);
  }

  updateResponseTaxonomy(payload: ResponseTaxonomy) {
    return this.http.put<ResponseTaxonomy>(`${this.apiUrl}/api/response-taxonomies`, payload);
  }

  deleteResponseTaxonomy(id: string) {
    return this.http.delete<void>(`${this.apiUrl}/api/response-taxonomies/${id}`);
  }

  // ── Substantive Areas ─────────────────────────────────────────────────────

  getSubstantiveAreas(params: PageParams = { pageSize: 10, pageIndex: 0, filter: '' }) {
    return this.http.get<SubstantiveAreasResponse>(`${this.apiUrl}/api/substantive-area`, {
      params: this.toHttpParams(params),
    });
  }

  getSubstantiveAreaById(id: string) {
    return this.http.get<SubstantiveArea>(`${this.apiUrl}/api/substantive-area/${id}`);
  }

  createSubstantiveArea(payload: Omit<SubstantiveArea, 'id'>) {
    return this.http.post<SubstantiveArea>(`${this.apiUrl}/api/substantive-area`, payload);
  }

  updateSubstantiveArea(payload: SubstantiveArea) {
    return this.http.put<SubstantiveArea>(`${this.apiUrl}/api/substantive-area`, payload);
  }

  deleteSubstantiveArea(id: string) {
    return this.http.delete<void>(`${this.apiUrl}/api/substantive-area/${id}`);
  }

  // ── Configured Data Elements ──────────────────────────────────────────────

  getConfiguredDataElements() {
    return this.http.get<ConfiguredDataElementsResponse>(
      `${this.apiUrl}/api/configured-data-elements`,
    );
  }

  getConfiguredDataElementById(id: string) {
    return this.http.get<ConfiguredDataElement>(
      `${this.apiUrl}/api/configured-data-elements/${id}`,
    );
  }

  createConfiguredDataElement(payload: Omit<ConfiguredDataElement, 'id'>) {
    return this.http.post<ConfiguredDataElement>(
      `${this.apiUrl}/api/configured-data-elements`,
      payload,
    );
  }

  updateConfiguredDataElement(payload: ConfiguredDataElement) {
    return this.http.put<ConfiguredDataElement>(
      `${this.apiUrl}/api/configured-data-elements`,
      payload,
    );
  }

  deleteConfiguredDataElement(id: string) {
    return this.http.delete<void>(`${this.apiUrl}/api/configured-data-elements/${id}`);
  }

  // ── Helpers ───────────────────────────────────────────────────────────────

  private toHttpParams(p: PageParams): HttpParams {
    return new HttpParams()
      .set('pageSize', p.pageSize ?? 10)
      .set('pageIndex', p.pageIndex ?? 0)
      .set('filter', p.filter ?? '');
  }
}
