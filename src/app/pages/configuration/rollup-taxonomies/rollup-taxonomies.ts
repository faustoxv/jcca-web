import { Component, computed, OnInit, signal, TemplateRef, viewChild } from '@angular/core';
import { NgClass } from '@angular/common';
import { ColumnDef, DataTableComponent } from '../../../shared/components/data-table/data-table';

type CategoryType = 'Situation' | 'Response';

interface RollupTaxonomy {
  id: string;
  name: string;
  category: CategoryType;
  sourceTaxonomies: number;
  mappedCategories: number;
}

const MOCK_ROLLUP_TAXONOMIES: RollupTaxonomy[] = [
  {
    id: '1',
    name: 'Total Safety Incidents',
    category: 'Situation',
    sourceTaxonomies: 3,
    mappedCategories: 14,
  },
  {
    id: '2',
    name: 'Clinical Quality Kpis',
    category: 'Situation',
    sourceTaxonomies: 3,
    mappedCategories: 14,
  },
  {
    id: '3',
    name: 'Board Level Compliance',
    category: 'Situation',
    sourceTaxonomies: 3,
    mappedCategories: 14,
  },
  {
    id: '4',
    name: 'FFT Program Incidents',
    category: 'Response',
    sourceTaxonomies: 3,
    mappedCategories: 14,
  },
];

@Component({
  selector: 'app-rollup-taxonomies',
  imports: [NgClass, DataTableComponent],
  templateUrl: './rollup-taxonomies.html',
})
export class RollupTaxonomiesComponent implements OnInit {
  protected rollupTaxonomies = signal<RollupTaxonomy[]>([]);
  protected total = signal(0);
  protected pageIndex = signal(0);
  protected readonly pageSize = 10;
  protected searchQuery = signal('');

  private nameTpl = viewChild.required<TemplateRef<{ $implicit: RollupTaxonomy }>>('nameTpl');
  private categoryTpl =
    viewChild.required<TemplateRef<{ $implicit: RollupTaxonomy }>>('categoryTpl');

  protected readonly columns = computed<ColumnDef<RollupTaxonomy>[]>(() => [
    { key: 'name', header: 'Rollup Name', cellTemplate: this.nameTpl() },
    { key: 'category', header: 'Category', cellTemplate: this.categoryTpl() },
    {
      key: 'sourceTaxonomies',
      header: 'Source Taxonomies',
      cell: (r) => `${r.sourceTaxonomies} Taxonomies`,
      cellClass: 'text-navy-900',
    },
    {
      key: 'mappedCategories',
      header: 'Mapped Categories',
      cell: (r) => `${r.mappedCategories} Categories`,
      cellClass: 'text-navy-900',
    },
  ]);

  ngOnInit(): void {
    this.load();
  }

  protected load(): void {
    const q = this.searchQuery().toLowerCase();
    const filtered = q
      ? MOCK_ROLLUP_TAXONOMIES.filter(
          (t) => t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q),
        )
      : MOCK_ROLLUP_TAXONOMIES;
    const start = this.pageIndex() * this.pageSize;
    this.rollupTaxonomies.set(filtered.slice(start, start + this.pageSize));
    this.total.set(filtered.length);
  }

  protected onPageChange(page: number): void {
    this.pageIndex.set(page - 1);
    this.load();
  }

  protected onRowAction(_taxonomy: RollupTaxonomy): void {}

  protected onSearchInput(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
    this.pageIndex.set(0);
    this.load();
  }
}
