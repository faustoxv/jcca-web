import { Component, inject, input, output } from '@angular/core';
import { Router } from '@angular/router';
import { Incident } from '../../models/incident.models';

@Component({
  selector: 'app-recent-incidents',
  templateUrl: './recent-incidents.html',
})
export class RecentIncidentsComponent {
  private router = inject(Router);

  incidents = input.required<Incident[]>();
  viewAll = output<void>();

  navigateToDetail(id: string): void {
    this.router.navigate(['/incidents', id]);
  }
}
