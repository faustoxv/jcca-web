import { Component, inject, OnInit, signal } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { LayoutService } from '../../layouts/layout.service';
import { StatCardComponent, StatCardData } from '../../shared/components/stat-card/stat-card';
import { RecentIncidentsComponent } from '../../shared/components/recent-incidents/recent-incidents';
import { StageDonutChartComponent } from '../../shared/components/stage-donut-chart/stage-donut-chart';
import { StageDataPoint } from '../../shared/models/dashboard.models';
import { User } from '../../shared/models/user.models';
import { Incident } from '../../shared/models/incident.models';

const MOCK_INCIDENTS: Incident[] = [
  {
    id: 'INC-402',
    program: 'JCCA Main',
    categories: ['Safety', 'Physical Abuse'],
    personsInvolved: ['Alice Abby', 'Bobbie Barney'],
    stage: 'Creation',
    date: '2026-04-29',
  },
  {
    id: 'INC-001',
    program: 'JCCA Main',
    categories: ['Safety', 'Medical'],
    personsInvolved: ['Charlie Conroy', 'Mike Morales'],
    stage: 'Incident Detail',
    date: '2026-04-28',
  },
  {
    id: 'INC-398',
    program: 'Community Center',
    categories: ['Behavioral'],
    personsInvolved: ['Sarah Jenkins', 'David Ross'],
    stage: 'Review',
    date: '2026-04-27',
  },
  {
    id: 'INC-395',
    program: 'Housing Support',
    categories: ['Safety', 'Physical Abuse'],
    personsInvolved: ['Kevin Smith', 'Laura Vance'],
    stage: 'Follow Up',
    date: '2026-04-26',
  },
  {
    id: 'INC-391',
    program: 'Youth Services',
    categories: ['Property', 'Physical Abuse'],
    personsInvolved: ['Robert Miller', 'Elena Fox'],
    stage: 'Compliance & PQ',
    date: '2026-04-25',
  },
  {
    id: 'INC-388',
    program: 'Employment Aid',
    categories: ['Physical Abuse', 'Safety'],
    personsInvolved: ['Charles Cooper', 'Mike Morales'],
    stage: 'Creation',
    date: '2026-04-24',
  },
  {
    id: 'INC-385',
    program: 'JCCA Main',
    categories: ['Safety', 'Physical Abuse'],
    personsInvolved: ['Charles Cooper', 'Mike Morales'],
    stage: 'Incident Detail',
    date: '2026-04-23',
  },
];

@Component({
  selector: 'app-dashboard',
  imports: [StatCardComponent, RecentIncidentsComponent, StageDonutChartComponent],
  templateUrl: './dashboard.html',
})
export class DashboardComponent implements OnInit {
  protected authService = inject(AuthService);
  private layout = inject(LayoutService);

  protected users = signal<User[]>([]);
  protected recentIncidents = MOCK_INCIDENTS;

  protected stats: StatCardData[] = [
    {
      value: '42',
      label: 'Active Investigations',
      iconUrl: '/icons/magnifying-glass-icon.svg',
      variant: 'blue',
    },
    { value: '87', label: 'Incident Volume', iconUrl: '/icons/info-icon.svg', variant: 'red' },
    {
      value: '3.2d',
      subValue: 'AVG',
      label: 'Incident Resolution Time',
      iconUrl: '/icons/clock-icon.svg',
      variant: '',
    },
    {
      value: '1.5d',
      subValue: 'AVG',
      label: 'Investigation Resolution Time',
      iconUrl: '/icons/clock-icon.svg',
      variant: '',
    },
  ];

  protected stageData: StageDataPoint[] = [
    { label: 'Creation', value: 45, color: '#4f86f7' },
    { label: 'Incident Detail', value: 23, color: '#a855f7' },
    { label: 'Review', value: 17, color: '#f59e0b' },
    { label: 'Follow Up', value: 9, color: '#f472b6' },
    { label: 'Compliance & PQ', value: 6, color: '#10b981' },
  ];

  ngOnInit(): void {
    this.layout.set({
      title: 'Dashboard',
      breadcrumb: 'Monitor and manage JCCA incident reports.',
      showBackButton: false,
      switchPlaces: false,
      darkHeader: true,
    });
  }

  protected onViewAll(): void {
    // TODO: navigate to incidents page
  }
}
