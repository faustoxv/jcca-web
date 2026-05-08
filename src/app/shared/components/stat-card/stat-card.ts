import { Component, input } from '@angular/core';

export type StatCardVariant = 'blue' | 'red' | 'green' | 'teal' | '';

export interface StatCardData {
  value: string;
  subValue?: string;
  label: string;
  iconUrl: string;
  variant?: StatCardVariant;
}

@Component({
  selector: 'app-stat-card',
  templateUrl: './stat-card.html',
})
export class StatCardComponent {
  stat = input.required<StatCardData>();
}
