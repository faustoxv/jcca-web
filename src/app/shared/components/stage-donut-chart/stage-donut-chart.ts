import { Component, computed, inject, input, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
  ApexChart,
  ApexDataLabels,
  ApexLegend,
  ApexPlotOptions,
  NgApexchartsModule,
} from 'ng-apexcharts';
import { StageDataPoint } from '../../models/dashboard.models';

@Component({
  selector: 'app-stage-donut-chart',
  imports: [NgApexchartsModule],
  templateUrl: './stage-donut-chart.html',
})
export class StageDonutChartComponent {
  private platformId = inject(PLATFORM_ID);
  protected isBrowser = isPlatformBrowser(this.platformId);

  data = input.required<StageDataPoint[]>();
  total = input.required<number>();
  title = input('Incident VS Investigation');
  subtitle = input('Trend Analysis');

  protected series = computed(() => this.data().map((d) => d.value));
  protected labels = computed(() => this.data().map((d) => d.label));
  protected colors = computed(() => this.data().map((d) => d.color));

  protected chartConfig: ApexChart = {
    type: 'donut' as const,
    height: 200,
    toolbar: { show: false },
    fontFamily: 'Lato, sans-serif',
  };

  protected plotOptionsConfig = computed(
    (): ApexPlotOptions => ({
      pie: {
        donut: {
          size: '65%',
          labels: {
            show: true,
            total: {
              show: true,
              label: 'Total',
              fontSize: '11px',
              color: '#94a3b8',
              formatter: () => String(this.total()),
            },
            value: { show: false },
            name: { offsetY: 5 },
          },
        },
      },
    }),
  );

  protected legendConfig: ApexLegend = { show: false };
  protected dataLabelsConfig: ApexDataLabels = { enabled: false };
}
