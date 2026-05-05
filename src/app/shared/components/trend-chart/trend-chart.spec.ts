import { TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { TrendChartComponent } from './trend-chart';
import { TrendDataPoint } from '../../models/dashboard.models';

const MOCK_DATA: TrendDataPoint[] = [
  { month: 'Apr', incidents: 22, investigations: 18 },
  { month: 'May', incidents: 60, investigations: 28 },
];

@Component({
  standalone: true,
  imports: [TrendChartComponent],
  template: '<app-trend-chart [data]="data" />',
})
class TestHost {
  data = MOCK_DATA;
}

describe('TrendChartComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TestHost] }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render title and subtitle', () => {
    const fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('p')?.textContent).toContain('Incident VS Investigation');
  });

  it('should render subtitle', () => {
    const fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
    const paras = fixture.nativeElement.querySelectorAll('p');
    expect(paras[1]?.textContent).toContain('Trend Analysis');
  });
});
