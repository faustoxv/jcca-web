import { Component, computed, OnInit, signal, TemplateRef, viewChild } from '@angular/core';
import { ColumnDef, DataTableComponent } from '../../../shared/components/data-table/data-table';

type DataType = 'List Item' | 'Data Time' | 'Number' | 'Text';

interface DataElement {
  id: string;
  name: string;
  dataType: DataType;
  assignments: number;
}

const MOCK_DATA_ELEMENTS: DataElement[] = [
  { id: '1', name: 'City Of Birth', dataType: 'List Item', assignments: 4 },
  { id: '2', name: 'Follow-Up Date', dataType: 'Data Time', assignments: 2 },
  { id: '3', name: 'External Ref Number', dataType: 'Number', assignments: 6 },
  { id: '4', name: 'External Ref Number', dataType: 'Text', assignments: 4 },
];

@Component({
  selector: 'app-data-elements',
  imports: [DataTableComponent],
  templateUrl: './data-elements.html',
})
export class DataElementsComponent implements OnInit {
  protected dataElements = signal<DataElement[]>([]);
  protected total = signal(0);
  protected pageIndex = signal(0);
  protected readonly pageSize = 10;
  protected searchQuery = signal('');

  private dataTypeTpl = viewChild.required<TemplateRef<{ $implicit: DataElement }>>('dataTypeTpl');
  private assignmentsTpl =
    viewChild.required<TemplateRef<{ $implicit: DataElement }>>('assignmentsTpl');

  protected readonly columns = computed<ColumnDef<DataElement>[]>(() => [
    {
      key: 'name',
      header: 'Element Name',
      cell: (r) => r.name,
      cellClass: 'font-medium text-navy-900',
    },
    { key: 'dataType', header: 'Data Type', cellTemplate: this.dataTypeTpl() },
    { key: 'assignments', header: 'Assignments', cellTemplate: this.assignmentsTpl() },
  ]);

  ngOnInit(): void {
    this.load();
  }

  protected load(): void {
    const q = this.searchQuery().toLowerCase();
    const filtered = q
      ? MOCK_DATA_ELEMENTS.filter(
          (e) => e.name.toLowerCase().includes(q) || e.dataType.toLowerCase().includes(q),
        )
      : MOCK_DATA_ELEMENTS;
    const start = this.pageIndex() * this.pageSize;
    this.dataElements.set(filtered.slice(start, start + this.pageSize));
    this.total.set(filtered.length);
  }

  protected onPageChange(page: number): void {
    this.pageIndex.set(page - 1);
    this.load();
  }

  protected onRowAction(_element: DataElement): void {}

  protected onSearchInput(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
    this.pageIndex.set(0);
    this.load();
  }
}
