import { Component, computed, inject, input, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
  ApexChart,
  ApexStroke,
  ApexFill,
  ApexDataLabels,
  ApexGrid,
  ApexTooltip,
  ApexLegend,
  ApexYAxis,
  NgApexchartsModule,
} from 'ng-apexcharts';
import { TrendDataPoint } from '../../models/dashboard.models';

@Component({
  selector: 'app-trend-chart',
  imports: [NgApexchartsModule],
  templateUrl: './trend-chart.html',
})
export class TrendChartComponent {
  private platformId = inject(PLATFORM_ID);
  protected isBrowser = isPlatformBrowser(this.platformId);

  data = input.required<TrendDataPoint[]>();
  title = input('Incident VS Investigation');
  subtitle = input('Trend Analysis');

  protected series = computed(() => {
    const pts = this.data();
    return [
      { name: 'Incidents', data: pts.map((d) => d.incidents) },
      { name: 'Investigations', data: pts.map((d) => d.investigations) },
    ];
  });

  protected chartConfig: ApexChart = {
    type: 'area' as const,
    height: 280,
    toolbar: { show: false },
    zoom: { enabled: false },
    fontFamily: 'Lato, sans-serif',
  };

  protected strokeConfig: ApexStroke = {
    curve: 'smooth' as const,
    width: [2.5, 1.5],
    dashArray: [0, 4],
  };

  protected fillConfig: ApexFill = {
    type: 'gradient',
    gradient: {
      shadeIntensity: 1,
      opacityFrom: 0.35,
      opacityTo: 0,
      stops: [0, 100],
    },
  };

  protected colors = ['#4f86f7', '#cbd5e1'];

  protected dataLabelsConfig: ApexDataLabels = { enabled: false };

  protected gridConfig: ApexGrid = {
    borderColor: '#f1f5f9',
    strokeDashArray: 0,
  };

  protected tooltipConfig: ApexTooltip = {
    shared: true,
    intersect: false,
  };

  protected legendConfig: ApexLegend = { show: false };

  protected yaxisConfig: ApexYAxis = {
    labels: {
      style: { colors: '#94a3b8', fontSize: '11px' },
    },
  };

  protected xaxisConfig = computed(() => ({
    categories: this.data().map((d) => d.month),
    labels: {
      style: { colors: '#94a3b8', fontSize: '11px' },
    },
    axisBorder: { show: false },
    axisTicks: { show: false },
  }));
}
