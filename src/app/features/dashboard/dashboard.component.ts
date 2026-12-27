import { Component, signal } from '@angular/core';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { SidebarMotivationalCardComponent } from '../../shared/components/sidebar/sidebar-motivational-card/sidebar-motivational-card.component';
import { SidebarNavComponent } from '../../shared/components/sidebar/sidebar-nav/sidebar-nav.component';
import { NAV_ITEMS } from '../../shared/constants/nav-items';

type ButtonVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'ghost';

interface VariantExample {
  variant: ButtonVariant;
  label: string;
}

@Component({
  imports: [ButtonComponent, SidebarNavComponent, SidebarMotivationalCardComponent],
  selector: 'app-dashboard',
  styleUrl: './dashboard.component.scss',
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  protected readonly activeNavItem = signal('dashboard');
  protected readonly navItems = NAV_ITEMS;

  protected readonly variants: VariantExample[] = [
    { variant: 'primary', label: 'Continue learning' },
    { variant: 'secondary', label: 'Start course' },
    { variant: 'success', label: 'Approve' },
    { variant: 'danger', label: 'Reject' },
    { variant: 'ghost', label: 'View all' },
  ];
}
