import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';
import { HeaderActionsComponent } from '../header-actions/header-actions.component';
import { HeaderBrandComponent } from '../header-brand/header-brand.component';
import { HeaderSearchComponent } from '../header-search/header-search.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HeaderBrandComponent, HeaderSearchComponent, HeaderActionsComponent],
  selector: 'app-header',
  styleUrl: './header.component.scss',
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  private readonly themeService = inject(ThemeService);

  protected readonly searchQuery = signal('');
  protected readonly darkTheme = computed(() => this.themeService.theme() === 'dark');

  protected handleSearch(query: string): void {
    this.searchQuery.set(query);
  }

  protected toggleTheme(): void {
    this.themeService.toggle();
  }
}
