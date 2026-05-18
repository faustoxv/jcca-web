import {
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  input,
  OnInit,
  output,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NgClass } from '@angular/common';
import { forkJoin, of } from 'rxjs';
import { ModalComponent } from '../../../shared/components/modal/modal';
import { SelectComponent, SelectOption } from '../../../shared/components/select/select';
import {
  DateRangePickerComponent,
  DateRange,
} from '../../../shared/components/date-range-picker/date-range-picker';
import {
  ConfiguredDataElement,
  CreateProgramPayload,
  UpdateProgramPayload,
  Program,
  ProgramDetail,
} from '../../../shared/models/program.models';
import { ProgramService } from '../../../core/services/program.service';
import { ToastService } from '../../../core/services/toast.service';

type CategoryUsage = 'multiple' | 'single';
type LocationStatus = 'Active' | 'Inactive';

interface ProgramLocation {
  locationId: string;
  name: string;
  status: LocationStatus;
  isCustom: boolean;
}
interface DataElementRow {
  id: string;
  name: string;
  beginDate: string;
  endDate: string;
}

@Component({
  selector: 'app-create-program-modal',
  imports: [ModalComponent, NgClass, SelectComponent, DateRangePickerComponent],
  templateUrl: './create-program-modal.html',
})
export class CreateProgramModalComponent implements OnInit {
  program = input<Program | null>(null);
  closed = output<void>();
  saved = output<void>();

  private programService = inject(ProgramService);
  private toastService = inject(ToastService);
  private destroyRef = inject(DestroyRef);
  private platformId = inject(PLATFORM_ID);

  protected isEditMode = computed(() => !!this.program());

  protected isRecordingType = computed(() => {
    if (!this.selectedProgramTypeId()) return true;
    const opt = this.programTypeOptions().find((o) => o.value === this.selectedProgramTypeId());
    return opt?.label.toLowerCase().includes('recording') ?? true;
  });

  protected programName = signal('');
  protected selectedProgramTypeId = signal('');
  protected selectedSubstantiveAreaId = signal('');
  protected selectedSituationTaxonomyId = signal('');
  protected selectedResponseTaxonomyId = signal('');
  protected categoryUsage = signal<CategoryUsage>('multiple');
  protected loadingOptions = signal(false);
  protected submitting = signal(false);
  protected showErrors = signal(false);

  protected isValid = computed(
    () =>
      !!this.programName().trim() &&
      !!this.selectedProgramTypeId() &&
      (!this.isRecordingType() || !!this.selectedSubstantiveAreaId()) &&
      !!this.selectedSituationTaxonomyId() &&
      (!this.isRecordingType() || !!this.selectedResponseTaxonomyId()),
  );

  protected programTypeOptions = signal<SelectOption[]>([]);
  protected substantiveAreaOptions = signal<SelectOption[]>([]);
  protected situationTaxonomyOptions = signal<SelectOption[]>([]);
  protected responseTaxonomyOptions = signal<SelectOption[]>([]);

  protected locationOptions = signal<SelectOption[]>([]);
  protected locationSearch = signal('');
  protected locationDropdownOpen = signal(false);
  protected newLocationStatus = signal<LocationStatus>('Active');
  protected newStatusDropdownOpen = signal(false);
  protected locations = signal<ProgramLocation[]>([]);

  protected filteredLocationOptions = computed(() => {
    const q = this.locationSearch().toLowerCase().trim();
    const addedIds = new Set(this.locations().map((l) => l.locationId));
    const addedNames = new Set(this.locations().map((l) => l.name.toLowerCase()));
    return this.locationOptions()
      .filter((o) => !addedIds.has(o.value) && !addedNames.has(o.label.toLowerCase()))
      .filter((o) => !q || o.label.toLowerCase().includes(q));
  });

  protected locationNameWarning = computed(() => {
    const name = this.locationSearch().trim().toLowerCase();
    if (!name) return false;
    return this.locations().some((l) => l.name.toLowerCase() === name);
  });

  protected dataElements = signal<DataElementRow[]>([]);
  protected configuredDataElementOptions = signal<SelectOption[]>([]);
  private allConfiguredDataElements = signal<ConfiguredDataElement[]>([]);

  constructor() {
    effect(() => {
      const p = this.program();
      this.programName.set(p?.name ?? '');
      this.selectedProgramTypeId.set('');
      this.selectedSubstantiveAreaId.set('');
      this.selectedSituationTaxonomyId.set('');
      this.selectedResponseTaxonomyId.set('');
      this.categoryUsage.set('multiple');
      this.locations.set([]);
    });
  }

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.loadingOptions.set(true);
    const program = this.program();
    forkJoin({
      programTypes: this.programService.getProgramTypes(),
      substantiveAreas: this.programService.getSubstantiveAreas({ pageSize: 100, pageIndex: 0 }),
      situationTaxonomies: this.programService.getSituationTaxonomies(),
      responseTaxonomies: this.programService.getResponseTaxonomies(),
      locations: this.programService.getLocations(),
      configuredDataElements: this.programService.getConfiguredDataElements(),
      detail: program ? this.programService.getProgramById(program.id) : of(null),
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (res) => {
          this.programTypeOptions.set(
            res.programTypes.programTypes.map((t) => ({ value: t.id, label: t.name })),
          );
          this.substantiveAreaOptions.set(
            res.substantiveAreas.substantiveAreas.map((a) => ({ value: a.id, label: a.name })),
          );
          this.situationTaxonomyOptions.set(
            res.situationTaxonomies.situationTaxonomies.map((t) => ({
              value: t.id,
              label: t.name,
            })),
          );
          this.responseTaxonomyOptions.set(
            res.responseTaxonomies.responseTaxonies.map((t) => ({
              value: t.id,
              label: t.taxonomyName,
            })),
          );
          this.locationOptions.set(
            res.locations.locations.map((l) => ({ value: l.id, label: l.locationName })),
          );
          this.allConfiguredDataElements.set(res.configuredDataElements.configuredDataElements);
          this.configuredDataElementOptions.set(
            res.configuredDataElements.configuredDataElements.map((e) => ({
              value: e.id,
              label: e.name,
            })),
          );
          if (res.detail) this.prefillFromDetail(res.detail);
          this.loadingOptions.set(false);
        },
        error: () => this.loadingOptions.set(false),
      });
  }

  private prefillFromDetail(detail: ProgramDetail): void {
    this.selectedProgramTypeId.set(detail.programType?.id ?? '');
    this.selectedSubstantiveAreaId.set(detail.substantiveArea?.id ?? '');
    this.selectedSituationTaxonomyId.set(detail.situationTaxonomy?.id ?? '');
    this.selectedResponseTaxonomyId.set(detail.responseTaxonomy?.id ?? '');
    this.locations.set(
      (detail.programLocations ?? []).map((pl) => {
        const dbLoc = this.locationOptions().find(
          (o) => o.label.toLowerCase() === pl.location.locationName.toLowerCase(),
        );
        return {
          locationId: dbLoc?.value ?? crypto.randomUUID(),
          name: pl.location.locationName,
          status: (pl.status ? 'Active' : 'Inactive') as LocationStatus,
          isCustom: !dbLoc,
        };
      }),
    );
    this.dataElements.set(
      [...(detail.cdePrograms ?? [])]
        .sort((a, b) => a.displayOrder - b.displayOrder)
        .map((cdp) => ({
          id: cdp.configuredDataElement.id,
          name: cdp.configuredDataElement.name,
          beginDate: cdp.beginDate.split('T')[0],
          endDate: cdp.endDate.split('T')[0],
        })),
    );
  }

  protected addLocation(locationId: string): void {
    if (!locationId) return;
    const already = this.locations().some((l) => l.locationId === locationId);
    if (already) return;
    const label = this.locationOptions().find((o) => o.value === locationId)?.label ?? locationId;
    this.locations.update((list) => [
      ...list,
      { locationId, name: label, status: this.newLocationStatus(), isCustom: false },
    ]);
  }

  protected openStatusLocationId = signal<string | null>(null);

  protected setLocationStatus(locationId: string, status: LocationStatus): void {
    this.locations.update((list) =>
      list.map((l) => (l.locationId === locationId ? { ...l, status } : l)),
    );
    this.openStatusLocationId.set(null);
  }

  protected closeLocationStatus(): void {
    setTimeout(() => this.openStatusLocationId.set(null), 150);
  }

  protected removeLocation(locationId: string): void {
    this.locations.update((list) => list.filter((l) => l.locationId !== locationId));
  }

  protected selectLocation(locationId: string): void {
    this.addLocation(locationId);
    this.locationSearch.set('');
    this.locationDropdownOpen.set(false);
  }

  protected confirmCustomLocation(): void {
    const name = this.locationSearch().trim();
    if (!name) return;
    if (this.locationNameWarning()) return;
    const match = this.filteredLocationOptions().find(
      (o) => o.label.toLowerCase() === name.toLowerCase(),
    );
    if (match) {
      this.selectLocation(match.value);
      return;
    }
    this.locations.update((list) => [
      ...list,
      { locationId: crypto.randomUUID(), name, status: this.newLocationStatus(), isCustom: true },
    ]);
    this.locationSearch.set('');
    this.locationDropdownOpen.set(false);
  }

  protected closeLocationDropdown(): void {
    setTimeout(() => this.locationDropdownOpen.set(false), 150);
  }

  protected closeStatusDropdown(): void {
    setTimeout(() => this.newStatusDropdownOpen.set(false), 150);
  }

  protected addDataElement(id: string, selectEl: HTMLSelectElement): void {
    if (!id) return;
    if (this.dataElements().some((r) => r.id === id)) {
      selectEl.value = '';
      return;
    }
    const opt = this.configuredDataElementOptions().find((o) => o.value === id);
    if (!opt) return;
    this.dataElements.update((rows) => [
      ...rows,
      { id, name: opt.label, beginDate: '', endDate: '' },
    ]);
    selectEl.value = '';
  }

  protected updateDataElementDates(id: string, range: DateRange): void {
    this.dataElements.update((rows) =>
      rows.map((r) => (r.id === id ? { ...r, beginDate: range.from, endDate: range.to } : r)),
    );
  }

  protected removeDataElement(id: string): void {
    this.dataElements.update((rows) => rows.filter((r) => r.id !== id));
  }

  protected dragIndex = signal<number | null>(null);
  protected dropTarget = signal<number | null>(null);

  protected onDragStart(index: number): void {
    this.dragIndex.set(index);
  }

  protected onDragOver(event: DragEvent, index: number): void {
    event.preventDefault();
    this.dropTarget.set(index);
  }

  protected onDrop(index: number): void {
    const from = this.dragIndex();
    if (from === null || from === index) {
      this.onDragEnd();
      return;
    }
    this.dataElements.update((rows) => {
      const updated = [...rows];
      const [moved] = updated.splice(from, 1);
      updated.splice(index, 0, moved);
      return updated;
    });
    this.onDragEnd();
  }

  protected onDragEnd(): void {
    this.dragIndex.set(null);
    this.dropTarget.set(null);
  }

  protected onSubmit(): void {
    const payload: CreateProgramPayload = {
      name: this.programName(),
      programTypeId: this.selectedProgramTypeId(),
      substantiveAreaId: this.selectedSubstantiveAreaId() || null,
      situationTaxonomyId: this.selectedSituationTaxonomyId(),
      responseTaxonomyId: this.selectedResponseTaxonomyId(),
      programLocations: this.locations().map((l) => ({
        status: l.status === 'Active',
        location: { ...(l.isCustom ? {} : { id: l.locationId }), locationName: l.name },
      })),
      cdePrograms: this.dataElements().map((el, i) => {
        const full = this.allConfiguredDataElements().find((e) => e.id === el.id);
        return {
          beginDate: el.beginDate ? `${el.beginDate}T00:00:00.000Z` : new Date().toISOString(),
          endDate: el.endDate ? `${el.endDate}T00:00:00.000Z` : new Date().toISOString(),
          displayOrder: i + 1,
          configuredDataElement: {
            id: el.id,
            name: el.name,
            definition: full?.definition ?? '',
            cdeDataTypeId: full?.cdeDataTypeId ?? '',
          },
        };
      }),
    };

    this.showErrors.set(true);
    if (!this.isValid()) return;

    this.submitting.set(true);
    const program = this.program();
    const request$ = program
      ? this.programService.updateProgram({ id: program.id, ...payload } as UpdateProgramPayload)
      : this.programService.createProgram(payload);

    request$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.submitting.set(false);
        this.toastService.show(
          program ? 'Program updated successfully' : 'Program created successfully',
        );
        this.saved.emit();
      },
      error: () => {
        this.toastService.show(
          program ? 'Failed to update program' : 'Failed to create program',
          'error',
        );
        this.submitting.set(false);
      },
    });
  }
}
