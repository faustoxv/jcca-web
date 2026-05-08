import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LayoutService } from '../../layouts/layout.service';

@Component({
  selector: 'app-incident-detail',
  template: `
    <div class="p-8">
      <p class="text-slate-400">Incident detail coming soon — ID: {{ incidentId }}</p>
    </div>
  `,
})
export class IncidentDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private layout = inject(LayoutService);

  protected incidentId = '';

  ngOnInit(): void {
    this.incidentId = this.route.snapshot.paramMap.get('id') ?? '';
    this.layout.set({
      title: this.incidentId,
      breadcrumb: 'Incident detail',
      showBackButton: true,
    });
  }
}
