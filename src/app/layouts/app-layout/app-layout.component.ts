import { Component } from '@angular/core';
import { DashboardComponent } from '../../features/dashboard/dashboard.component';

@Component({
  imports: [DashboardComponent],
  selector: 'app-layout',
  styleUrl: './app-layout.component.scss',
  templateUrl: './app-layout.component.html',
})
export class AppLayoutComponent {}
