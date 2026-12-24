import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-header-actions',
  styleUrl: './header-actions.component.scss',
  templateUrl: './header-actions.component.html',
})
export class HeaderActionsComponent {
  readonly darkTheme = input.required<boolean>();
  readonly themeToggle = output<void>();
}
