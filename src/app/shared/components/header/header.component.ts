import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeaderBrandComponent } from '../header-brand/header-brand.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HeaderBrandComponent],
  selector: 'app-header',
  styleUrl: './header.component.scss',
  templateUrl: './header.component.html',
})
export class HeaderComponent {}
