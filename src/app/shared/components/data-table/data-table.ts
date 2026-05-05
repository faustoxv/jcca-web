import { Component, input, output, TemplateRef } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

export interface ColumnDef<T> {
  key: string;
  header: string;
  cell?: (row: T) => string | number;
  cellTemplate?: TemplateRef<{ $implicit: T }>;
  headerClass?: string;
  cellClass?: string;
}

@Component({
  selector: 'app-data-table',
  imports: [NgTemplateOutlet],
  templateUrl: './data-table.html',
})
export class DataTableComponent<T> {
  columns = input.required<ColumnDef<T>[]>();
  rows = input.required<T[]>();
  rowAction = output<T>();
}
