import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { LayoutService } from '../../layouts/layout.service';
import { StatCardComponent, StatCardVariant } from '../../shared/components/stat-card/stat-card';
import { TrendChartComponent } from '../../shared/components/trend-chart/trend-chart';
import { StageDonutChartComponent } from '../../shared/components/stage-donut-chart/stage-donut-chart';
import { TrendDataPoint, StageDataPoint } from '../../shared/models/dashboard.models';

interface StatCard {
  value: string;
  label: string;
  iconUrl: string;
  variant: StatCardVariant;
}

@Component({
  selector: 'app-dashboard',
  imports: [StatCardComponent, TrendChartComponent, StageDonutChartComponent],
  templateUrl: './dashboard.html',
})
export class DashboardComponent implements OnInit {
  protected authService = inject(AuthService);
  private layout = inject(LayoutService);

  protected stats: StatCard[] = [
    {
      value: '42',
      label: 'Active Investigations',
      iconUrl: '/icons/magnifying-glass-icon.svg',
      variant: 'blue',
    },
    { value: '87', label: 'Incident Volume', iconUrl: '/icons/info-icon.svg', variant: 'red' },
    {
      value: '94.2%',
      label: 'Resolution Rate',
      iconUrl: '/icons/check-icon.svg',
      variant: 'green',
    },
    { value: '3.2d', label: 'AVG Resolution Time', iconUrl: '/icons/clock-icon.svg', variant: '' },
  ];

  protected trendData: TrendDataPoint[] = [
    { month: 'Apr', incidents: 22, investigations: 18 },
    { month: 'May', incidents: 60, investigations: 28 },
    { month: 'Jun', incidents: 45, investigations: 25 },
    { month: 'Jul', incidents: 38, investigations: 22 },
    { month: 'Aug', incidents: 42, investigations: 21 },
    { month: 'Sep', incidents: 35, investigations: 24 },
    { month: 'Oct', incidents: 30, investigations: 22 },
    { month: 'Nov', incidents: 28, investigations: 20 },
    { month: 'Dec', incidents: 25, investigations: 19 },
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
}
