import { Component, signal } from '@angular/core';
import { NavItem } from '../../core/models/nav-item.model';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { SidebarNavItemComponent } from '../../shared/components/sidebar/sidebar-nav-item/sidebar-nav-item.component';

type ButtonVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'ghost';

interface VariantExample {
  variant: ButtonVariant;
  label: string;
}

@Component({
  imports: [ButtonComponent, SidebarNavItemComponent],
  selector: 'app-dashboard',
  styleUrl: './dashboard.component.scss',
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  protected readonly activeNavItem = signal('dashboard');
  protected readonly navExamples: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: 'M3 11l9-8 9 8M5 10v10h14V10' },
    {
      id: 'topics',
      label: ' Topics',
      icon: 'M4 6h16M4 12h16M4 18h16',
      children: [
        { id: 'components', label: 'Components' },
        { id: 'signals', label: 'Signals' },
      ],
    },
  ];

  protected readonly variants: VariantExample[] = [
    { variant: 'primary', label: 'Continue learning' },
    { variant: 'secondary', label: 'Start course' },
    { variant: 'success', label: 'Approve' },
    { variant: 'danger', label: 'Reject' },
    { variant: 'ghost', label: 'View all' },
  ];
}
