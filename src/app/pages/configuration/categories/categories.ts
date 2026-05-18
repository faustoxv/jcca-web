import { Component, computed, OnInit, signal, TemplateRef, viewChild } from '@angular/core';
import { NgClass } from '@angular/common';
import { ColumnDef, DataTableComponent } from '../../../shared/components/data-table/data-table';

type ClassificationType = 'Situation' | 'Response';

interface Category {
  id: string;
  name: string;
  classificationType: ClassificationType;
}

const MOCK_CATEGORIES: Category[] = [
  { id: '1', name: "Child's Alcohol/Drug Use", classificationType: 'Situation' },
  { id: '2', name: 'Choking/Twisting/Shaking', classificationType: 'Response' },
  { id: '3', name: 'Medical Hospitalization', classificationType: 'Response' },
  { id: '4', name: 'Staff Misconduct', classificationType: 'Situation' },
  { id: '5', name: 'Medication Variance', classificationType: 'Situation' },
  { id: '6', name: 'Physical Abuse', classificationType: 'Situation' },
  { id: '7', name: 'Elopement', classificationType: 'Situation' },
  { id: '8', name: 'Restraint Use', classificationType: 'Response' },
  { id: '9', name: 'Suicide Attempt', classificationType: 'Situation' },
  { id: '10', name: 'Property Damage', classificationType: 'Situation' },
  { id: '11', name: 'Medication Error', classificationType: 'Response' },
  { id: '12', name: 'Neglect', classificationType: 'Situation' },
];

@Component({
  selector: 'app-categories',
  imports: [NgClass, DataTableComponent],
  templateUrl: './categories.html',
})
export class CategoriesComponent implements OnInit {
  protected categories = signal<Category[]>([]);
  protected total = signal(0);
  protected pageIndex = signal(0);
  protected readonly pageSize = 10;
  protected searchQuery = signal('');

  private nameTpl = viewChild.required<TemplateRef<{ $implicit: Category }>>('nameTpl');
  private typeTpl = viewChild.required<TemplateRef<{ $implicit: Category }>>('typeTpl');

  protected readonly columns = computed<ColumnDef<Category>[]>(() => [
    { key: 'name', header: 'Category Name', cellTemplate: this.nameTpl() },
    { key: 'classificationType', header: 'Classification Type', cellTemplate: this.typeTpl() },
  ]);

  ngOnInit(): void {
    this.load();
  }

  protected load(): void {
    const q = this.searchQuery().toLowerCase();
    const filtered = q
      ? MOCK_CATEGORIES.filter(
          (c) => c.name.toLowerCase().includes(q) || c.classificationType.toLowerCase().includes(q),
        )
      : MOCK_CATEGORIES;
    const start = this.pageIndex() * this.pageSize;
    this.categories.set(filtered.slice(start, start + this.pageSize));
    this.total.set(filtered.length);
  }

  protected onPageChange(page: number): void {
    this.pageIndex.set(page - 1);
    this.load();
  }

  protected onRowAction(_category: Category): void {}

  protected onSearchInput(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
    this.pageIndex.set(0);
    this.load();
  }
}
