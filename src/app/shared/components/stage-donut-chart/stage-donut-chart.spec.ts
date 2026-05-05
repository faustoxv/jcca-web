import { TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { StageDonutChartComponent } from './stage-donut-chart';
import { StageDataPoint } from '../../models/dashboard.models';

const MOCK_DATA: StageDataPoint[] = [
  { label: 'Creation', value: 45, color: '#4f86f7' },
  { label: 'Incident Detail', value: 23, color: '#a855f7' },
  { label: 'Review', value: 17, color: '#f59e0b' },
  { label: 'Follow Up', value: 9, color: '#f472b6' },
  { label: 'Compliance & PQ', value: 6, color: '#10b981' },
];

@Component({
  standalone: true,
  imports: [StageDonutChartComponent],
  template: '<app-stage-donut-chart [data]="data" [total]="total" />',
})
class TestHost {
  data = MOCK_DATA;
  total = 42;
}

describe('StageDonutChartComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TestHost] }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render all legend items', () => {
    const fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
    const items = fixture.nativeElement.querySelectorAll('[data-legend-item]');
    expect(items.length).toBe(5);
  });
});
