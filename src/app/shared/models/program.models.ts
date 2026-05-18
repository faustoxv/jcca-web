import { PageParams } from './pagination.models';

// ── Situation Taxonomy ──────────────────────────────────────────────────────

export interface SituationTaxonomy {
  id: string;
  name: string;
  isMultiItem: boolean;
}

export interface SituationTaxonomiesResponse {
  situationTaxonomies: SituationTaxonomy[];
  total: number;
  params?: PageParams;
}

// ── Response Taxonomy ───────────────────────────────────────────────────────

export interface ResponseTaxonomy {
  id: string;
  taxonomyName: string;
  isMultiItem: boolean;
}

export interface ResponseTaxonomiesResponse {
  responseTaxonies: ResponseTaxonomy[];
  total: number;
  params?: PageParams;
}

// ── Program Type ────────────────────────────────────────────────────────────

export interface ProgramType {
  id: string;
  name: string;
}

export interface ProgramTypesResponse {
  programTypes: ProgramType[];
  total: number;
  params?: PageParams;
}

// ── Substantive Area ────────────────────────────────────────────────────────

export interface SubstantiveArea {
  id: string;
  name: string;
}

export interface SubstantiveAreasResponse {
  substantiveAreas: SubstantiveArea[];
  total: number;
  params?: PageParams;
}

// ── Location ────────────────────────────────────────────────────────────────

export interface Location {
  id: string;
  locationName: string;
}

export interface LocationsResponse {
  locations: Location[];
  total: number;
  params?: PageParams;
}

// ── Configured Data Element ─────────────────────────────────────────────────

export interface ConfiguredDataElement {
  id: string;
  name: string;
  definition: string;
  cdeDataTypeId: string;
  dataType?: string;
}

export interface ConfiguredDataElementsResponse {
  configuredDataElements: ConfiguredDataElement[];
  total: number;
  params: PageParams;
}

// ── Program ─────────────────────────────────────────────────────────────────

export interface Program {
  id: string;
  name: string;
  situationTaxonomy: SituationTaxonomy;
}

export interface ProgramDetail {
  id: string;
  name: string;
  programType: ProgramType;
  substantiveArea: SubstantiveArea;
  situationTaxonomy: SituationTaxonomy;
  responseTaxonomy: ResponseTaxonomy;
  programLocations: Array<{
    status: boolean;
    location: { id: string; locationName: string };
  }>;
  cdePrograms: Array<{
    beginDate: string;
    endDate: string;
    displayOrder: number;
    configuredDataElement: ConfiguredDataElement;
  }>;
}

export interface ProgramsResponse {
  programs: Program[];
  total: number;
  params: PageParams;
}

// ── Create Program Payload ───────────────────────────────────────────────────

export interface CreateProgramLocationPayload {
  status: boolean;
  location: { id?: string; locationName: string };
}

export interface CreateCdeProgramPayload {
  beginDate: string;
  endDate: string;
  displayOrder: number;
  configuredDataElement: {
    id: string;
    name: string;
    definition: string;
    cdeDataTypeId: string;
  };
}

export interface UpdateProgramPayload extends CreateProgramPayload {
  id: string;
}

export interface CreateProgramPayload {
  name: string;
  programTypeId: string;
  substantiveAreaId: string | null;
  situationTaxonomyId: string;
  responseTaxonomyId: string;
  programLocations: CreateProgramLocationPayload[];
  cdePrograms: CreateCdeProgramPayload[];
}
