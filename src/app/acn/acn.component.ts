import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Status } from './acn.model';
import { AcnService } from './acn.service';

@Component({
  selector: 'app-acn',
  imports: [FormsModule],
  templateUrl: './acn.component.html',
  styleUrl: './acn.component.css',
  standalone: true,
})

export class AcnComponent {
  enteredAcn = '';
  checkingStatus: Status = 'uncheck';

  private acnService = inject(AcnService);

  onSubmit() {
    const status = this.acnService.validateAcnInput(this.enteredAcn);
    this.checkingStatus = status;
  }

  onEnteredAcnChange() {
    this.checkingStatus = 'uncheck';
  }
}
