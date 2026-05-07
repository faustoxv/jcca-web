import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StageDonutChartComponent } from './stage-donut-chart';

describe('StageDonutChartComponent', () => {
  let fixture: ComponentFixture<StageDonutChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StageDonutChartComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(StageDonutChartComponent);
    fixture.componentRef.setInput('data', []);
    fixture.componentRef.setInput('total', 0);
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });
});
