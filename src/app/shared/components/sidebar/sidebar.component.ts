import { Component, signal } from '@angular/core';
import { NAV_ITEMS } from '../../constants/nav-items';
import { SidebarMotivationalCardComponent } from './sidebar-motivational-card/sidebar-motivational-card.component';
import { SidebarNavComponent } from './sidebar-nav/sidebar-nav.component';

@Component({
  imports: [SidebarMotivationalCardComponent, SidebarNavComponent],
  selector: 'app-sidebar',
  styleUrl: './sidebar.component.scss',
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  protected readonly navItems = NAV_ITEMS;
  protected readonly activeNavItem = signal('dashboard');
}
