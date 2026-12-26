import { Component } from '@angular/core';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { HeaderComponent } from '../../shared/components/header/header.component';

@Component({
  imports: [FooterComponent, HeaderComponent],
  selector: 'app-layout',
  styleUrl: './app-layout.component.scss',
  templateUrl: './app-layout.component.html',
})
export class AppLayoutComponent {}
