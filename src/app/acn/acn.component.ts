import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MessageDirective } from './message.directive';
import { Status } from './acn.model';
import { AcnService } from './acn.service';

@Component({
  selector: 'app-acn',
  imports: [FormsModule, MessageDirective],
  templateUrl: './acn.component.html',
  styleUrl: './acn.component.css',
  standalone: true,
})

export class AcnComponent {
  enteredAcn = '';
  isValid: Status = 'idle';

  private acnService = inject(AcnService);

  onSubmit() {
    const status = this.acnService.validateAcnInput(this.enteredAcn);
    this.isValid = status;
  }

  onEnteredAcnChange() {
    this.isValid = 'idle';
  }
}
