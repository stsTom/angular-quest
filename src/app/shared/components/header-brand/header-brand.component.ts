import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-header-brand',
  styleUrl: './header-brand.component.scss',
  templateUrl: './header-brand.component.html',
})
export class HeaderBrandComponent {
  readonly tagline = input<string>();
}
