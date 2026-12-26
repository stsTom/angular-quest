import { Component } from '@angular/core';
import { ButtonComponent } from '../../shared/components/button/button.component';

type ButtonVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'ghost';

interface VariantExample {
  variant: ButtonVariant;
  label: string;
}

@Component({
  imports: [ButtonComponent],
  selector: 'app-dashboard',
  styleUrl: './dashboard.component.scss',
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  protected readonly variants: VariantExample[] = [
    { variant: 'primary', label: 'Continue learning' },
    { variant: 'secondary', label: 'Start course' },
    { variant: 'success', label: 'Approve' },
    { variant: 'danger', label: 'Reject' },
    { variant: 'ghost', label: 'View all' },
  ];
}
