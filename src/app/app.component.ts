import { Component, signal } from '@angular/core';
import { AcnComponent } from './acn/acn.component';

@Component({
  selector: 'app-root',
  imports: [AcnComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  protected readonly title = signal('challenge');
}
