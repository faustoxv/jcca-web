import { Component, computed, input, output, signal } from '@angular/core';
import { DateRange, DateRangePickerComponent } from '../date-range-picker/date-range-picker';
import { SelectComponent, SelectOption } from '../select/select';

export interface FilterState {
  search: string;
  program: string;
  category: string;
  dateFrom: string;
  dateTo: string;
}

const EMPTY: FilterState = { search: '', program: '', category: '', dateFrom: '', dateTo: '' };

@Component({
  selector: 'app-filter-bar',
  imports: [DateRangePickerComponent, SelectComponent],
  templateUrl: './filter-bar.html',
})
export class FilterBarComponent {
  programs = input<string[]>([]);
  categories = input<string[]>([]);

  protected programOptions = computed<SelectOption[]>(() =>
    this.programs().map((p) => ({ value: p, label: p })),
  );
  protected categoryOptions = computed<SelectOption[]>(() =>
    this.categories().map((c) => ({ value: c, label: c })),
  );

  filtersChange = output<FilterState>();

  protected search = signal('');
  protected selectedProgram = signal('');
  protected selectedCategory = signal('');
  protected dateFrom = signal('');
  protected dateTo = signal('');

  protected setSearch(value: string): void {
    this.search.set(value);
    this.emit();
  }

  protected setProgram(value: string): void {
    this.selectedProgram.set(value);
    this.emit();
  }

  protected setCategory(value: string): void {
    this.selectedCategory.set(value);
    this.emit();
  }

  protected onRangeChange(range: DateRange): void {
    this.dateFrom.set(range.from);
    this.dateTo.set(range.to);
    this.emit();
  }

  protected reset(): void {
    this.search.set('');
    this.selectedProgram.set('');
    this.selectedCategory.set('');
    this.dateFrom.set('');
    this.dateTo.set('');
    this.filtersChange.emit({ ...EMPTY });
  }

  private emit(): void {
    this.filtersChange.emit({
      search: this.search(),
      program: this.selectedProgram(),
      category: this.selectedCategory(),
      dateFrom: this.dateFrom(),
      dateTo: this.dateTo(),
    });
  }
}
