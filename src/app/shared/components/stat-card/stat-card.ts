import { Component, input } from '@angular/core';

export type StatCardVariant = 'blue' | 'red' | 'green' | 'teal' | '';

@Component({
  selector: 'app-stat-card',
  templateUrl: './stat-card.html',
})
export class StatCardComponent {
  value = input.required<string>();
  label = input.required<string>();
  iconUrl = input.required<string>();
  variant = input<StatCardVariant>('');
}
