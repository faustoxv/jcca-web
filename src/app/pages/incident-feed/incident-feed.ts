import { Component, computed, inject, OnInit, signal, TemplateRef, viewChild } from '@angular/core';
import { LayoutService } from '../../layouts/layout.service';
import { FilterBarComponent, FilterState } from '../../shared/components/filter-bar/filter-bar';
import { DataTableComponent, ColumnDef } from '../../shared/components/data-table/data-table';
import { Incident, STAGE_CONFIG } from '../../shared/models/incident.models';

const ALL_PROGRAMS = [
  'JCCA Main',
  'Community Center',
  'Housing Support',
  'Youth Services',
  'Employment Aid',
];
const ALL_CATEGORIES = ['Safety', 'Compliance', 'HR', 'Environmental', 'Health', 'Operations'];

const MOCK_INCIDENTS: Incident[] = [
  {
    id: 'INC-001',
    program: 'JCCA Main',
    categories: ['Safety', 'Compliance'],
    personsInvolved: ['John Smith', 'Maria Lopez'],
    stage: 'Creation',
    date: '2026-04-01',
  },
  {
    id: 'INC-002',
    program: 'Community Center',
    categories: ['HR'],
    personsInvolved: ['David Chen'],
    stage: 'Incident Detail',
    date: '2026-04-03',
  },
  {
    id: 'INC-003',
    program: 'Housing Support',
    categories: ['Environmental'],
    personsInvolved: ['Sarah Johnson', 'Tom Davis'],
    stage: 'Review',
    date: '2026-04-05',
  },
  {
    id: 'INC-004',
    program: 'Youth Services',
    categories: ['Safety'],
    personsInvolved: ['Emma Wilson'],
    stage: 'Follow Up',
    date: '2026-04-07',
  },
  {
    id: 'INC-005',
    program: 'Employment Aid',
    categories: ['Compliance', 'HR'],
    personsInvolved: ['James Brown', 'Lisa Martinez'],
    stage: 'Compliance & PQ',
    date: '2026-04-08',
  },
  {
    id: 'INC-006',
    program: 'JCCA Main',
    categories: ['Health'],
    personsInvolved: ['Robert Taylor'],
    stage: 'Creation',
    date: '2026-04-10',
  },
  {
    id: 'INC-007',
    program: 'Community Center',
    categories: ['Operations'],
    personsInvolved: ['Jennifer White', 'Mark Harris'],
    stage: 'Incident Detail',
    date: '2026-04-12',
  },
  {
    id: 'INC-008',
    program: 'Housing Support',
    categories: ['Safety', 'Health'],
    personsInvolved: ['Patricia Anderson'],
    stage: 'Review',
    date: '2026-04-14',
  },
  {
    id: 'INC-009',
    program: 'Youth Services',
    categories: ['Compliance'],
    personsInvolved: ['Christopher Jackson'],
    stage: 'Follow Up',
    date: '2026-04-15',
  },
  {
    id: 'INC-010',
    program: 'Employment Aid',
    categories: ['HR', 'Operations'],
    personsInvolved: ['Barbara Thomas', 'Paul Moore'],
    stage: 'Creation',
    date: '2026-04-17',
  },
  {
    id: 'INC-011',
    program: 'JCCA Main',
    categories: ['Environmental'],
    personsInvolved: ['Michael Garcia'],
    stage: 'Incident Detail',
    date: '2026-04-18',
  },
  {
    id: 'INC-012',
    program: 'Community Center',
    categories: ['Safety'],
    personsInvolved: ['Elizabeth Martinez'],
    stage: 'Review',
    date: '2026-04-20',
  },
  {
    id: 'INC-013',
    program: 'Housing Support',
    categories: ['Compliance', 'Safety'],
    personsInvolved: ['Daniel Robinson', 'Karen Lee'],
    stage: 'Compliance & PQ',
    date: '2026-04-21',
  },
  {
    id: 'INC-014',
    program: 'Youth Services',
    categories: ['HR'],
    personsInvolved: ['Matthew Walker'],
    stage: 'Creation',
    date: '2026-04-22',
  },
  {
    id: 'INC-015',
    program: 'Employment Aid',
    categories: ['Health', 'Operations'],
    personsInvolved: ['Nancy Hall', 'Steven Allen'],
    stage: 'Follow Up',
    date: '2026-04-23',
  },
  {
    id: 'INC-016',
    program: 'JCCA Main',
    categories: ['Safety', 'HR'],
    personsInvolved: ['Kevin Young'],
    stage: 'Review',
    date: '2026-04-24',
  },
  {
    id: 'INC-017',
    program: 'Community Center',
    categories: ['Compliance'],
    personsInvolved: ['Amanda King', 'Ryan Wright'],
    stage: 'Incident Detail',
    date: '2026-04-25',
  },
  {
    id: 'INC-018',
    program: 'Housing Support',
    categories: ['Environmental', 'Health'],
    personsInvolved: ['Melissa Scott'],
    stage: 'Creation',
    date: '2026-04-26',
  },
  {
    id: 'INC-019',
    program: 'Youth Services',
    categories: ['Operations'],
    personsInvolved: ['Eric Green', 'Deborah Baker'],
    stage: 'Compliance & PQ',
    date: '2026-04-27',
  },
  {
    id: 'INC-020',
    program: 'Employment Aid',
    categories: ['Safety'],
    personsInvolved: ['Timothy Adams'],
    stage: 'Follow Up',
    date: '2026-04-28',
  },
  {
    id: 'INC-021',
    program: 'JCCA Main',
    categories: ['HR', 'Compliance'],
    personsInvolved: ['Cynthia Nelson'],
    stage: 'Review',
    date: '2026-04-29',
  },
];

const PAGE_SIZE = 7;

@Component({
  selector: 'app-incident-feed',
  imports: [FilterBarComponent, DataTableComponent],
  templateUrl: './incident-feed.html',
})
export class IncidentFeedComponent implements OnInit {
  private layout = inject(LayoutService);

  protected readonly PAGE_SIZE = PAGE_SIZE;
  protected readonly programs = ALL_PROGRAMS;
  protected readonly categories = ALL_CATEGORIES;

  private categoriesTpl = viewChild.required<TemplateRef<{ $implicit: Incident }>>('categoriesTpl');
  private personsTpl = viewChild.required<TemplateRef<{ $implicit: Incident }>>('personsTpl');
  private stageTpl = viewChild.required<TemplateRef<{ $implicit: Incident }>>('stageTpl');

  protected columns = computed((): ColumnDef<Incident>[] => [
    {
      key: 'id',
      header: 'ID',
      cell: (i) => i.id,
      cellClass: 'font-bold text-navy-900 whitespace-nowrap',
    },
    {
      key: 'program',
      header: 'Program',
      cell: (i) => i.program,
      cellClass: 'font-semibold text-navy-800 whitespace-nowrap',
    },
    { key: 'cats', header: 'Categories', cellTemplate: this.categoriesTpl() },
    { key: 'persons', header: 'Person Involved', cellTemplate: this.personsTpl() },
    { key: 'stage', header: 'Stage', cellTemplate: this.stageTpl() },
  ]);

  private filters = signal<FilterState>({
    search: '',
    program: '',
    category: '',
    dateFrom: '',
    dateTo: '',
  });
  protected currentPage = signal(1);

  protected filteredIncidents = computed(() => {
    const { search, program, category, dateFrom, dateTo } = this.filters();
    const q = search.toLowerCase().trim();

    return MOCK_INCIDENTS.filter((inc) => {
      if (
        q &&
        !inc.id.toLowerCase().includes(q) &&
        !inc.program.toLowerCase().includes(q) &&
        !inc.personsInvolved.some((p) => p.toLowerCase().includes(q))
      )
        return false;
      if (program && inc.program !== program) return false;
      if (category && !inc.categories.includes(category)) return false;
      if (dateFrom && inc.date < dateFrom) return false;
      if (dateTo && inc.date > dateTo) return false;
      return true;
    });
  });

  protected totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredIncidents().length / PAGE_SIZE)),
  );

  protected pageIncidents = computed(() => {
    const page = Math.min(this.currentPage(), this.totalPages());
    const start = (page - 1) * PAGE_SIZE;
    return this.filteredIncidents().slice(start, start + PAGE_SIZE);
  });

  protected visiblePages = computed(() => {
    const total = this.totalPages();
    const current = this.currentPage();
    const start = Math.max(1, Math.min(current - 2, total - 4));
    const end = Math.min(total, start + 4);
    const pages: number[] = [];
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  });

  protected rangeStart = computed(() => (this.currentPage() - 1) * PAGE_SIZE + 1);
  protected rangeEnd = computed(() =>
    Math.min(this.currentPage() * PAGE_SIZE, this.filteredIncidents().length),
  );

  ngOnInit(): void {
    this.layout.set({
      title: 'Incident Feed',
      breadcrumb: 'Monitor and manage JCCA incident reports.',
      showBackButton: true,
      switchPlaces: true,
      darkHeader: false,
      headerAction: {
        label: 'New Incident',
        icon: 'plus',
        onClick: () => console.log('new incident'),
      },
    });
  }

  protected onFiltersChange(filters: FilterState): void {
    this.filters.set(filters);
    this.currentPage.set(1);
  }

  protected goToPage(page: number): void {
    this.currentPage.set(Math.max(1, Math.min(page, this.totalPages())));
  }

  protected onRowAction(incident: Incident): void {
    console.log('row action:', incident);
  }

  protected stageStyle(stage: string): { background: string; color: string } {
    const cfg = STAGE_CONFIG[stage];
    if (cfg) return { background: cfg.bg, color: cfg.color };
    return { background: '#f1f5f9', color: '#475569' };
  }
}
