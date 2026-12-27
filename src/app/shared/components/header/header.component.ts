import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';
import { CURRENT_USER_MOCK } from '../../mocks/user.mock';
import { HeaderActionsComponent } from '../header-actions/header-actions.component';
import { HeaderBrandComponent } from '../header-brand/header-brand.component';
import { HeaderSearchComponent } from '../header-search/header-search.component';
import { HeaderUserProfileComponent } from '../header-user-profile/header-user-profile.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HeaderBrandComponent,
    HeaderSearchComponent,
    HeaderActionsComponent,
    HeaderUserProfileComponent,
  ],
  selector: 'app-header',
  styleUrl: './header.component.scss',
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  private readonly themeService = inject(ThemeService);

  protected readonly currentUser = CURRENT_USER_MOCK;
  protected readonly searchQuery = signal('');
  protected readonly profileMenuOpen = signal(false);
  protected readonly darkTheme = computed(() => this.themeService.theme() === 'dark');

  protected handleSearch(query: string): void {
    this.searchQuery.set(query);
  }

  protected toggleProfileMenu(): void {
    this.profileMenuOpen.update((open) => !open);
  }

  protected toggleTheme(): void {
    this.themeService.toggle();
  }
}
