import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcnComponent } from './acn.component';
import { FormsModule } from '@angular/forms';
import { AcnService } from './acn.service';

describe('AcnComponent', () => {
  let component: AcnComponent;
  let fixture: ComponentFixture<AcnComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcnComponent, FormsModule],
      providers: [AcnService],
    }).compileComponents();
    fixture = TestBed.createComponent(AcnComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();        // establish baseline so Angular records the initial binding values
    await fixture.whenStable();     // wait for any async tasks (e.g. NgModel) to settle
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('onSubmit / onEnteredAcnChange', () => {
    it('onSubmit sets checkingStatus from AcnService.validateAcnInput', () => {
      component.enteredAcn = '004085616';
      component.onSubmit();
      expect(component.checkingStatus).toBe('valid');
      component.enteredAcn = '004085617';
      component.onSubmit();
      expect(component.checkingStatus).toBe('invalid');
    });

    it('onEnteredAcnChange resets checkingStatus to uncheck', () => {
      component.checkingStatus = 'valid';
      component.onEnteredAcnChange();
      expect(component.checkingStatus).toBe('uncheck');
    });
  });

  describe('template checkingStatus → view', () => {
    function hostEl(): HTMLElement {
      return fixture.nativeElement as HTMLElement;
    }

    it('hides the status row when checkingStatus is uncheck', () => {
      component.checkingStatus = 'uncheck';
      fixture.detectChanges();
      const host = hostEl();
      expect(host.querySelector('.success-icon')).toBeNull();
      expect(host.querySelector('.error-icon')).toBeNull();
    });

    it('renders the success row when checkingStatus is valid', () => {
      component.enteredAcn = '004085616';
      component.onSubmit();           // drives checkingStatus to 'valid'
      fixture.detectChanges();        // tells Angular: re-run the template now
      const host = hostEl();
      expect(component.checkingStatus).toBe('valid');
      expect(host.querySelector('.success-icon')).toBeTruthy();
      expect(host.querySelector('.error-icon')).toBeNull();
    });

    it('renders the error row when checkingStatus is invalid', () => {
      component.enteredAcn = '004085617';
      component.onSubmit();
      fixture.detectChanges();
      const host = hostEl();
      expect(component.checkingStatus).toBe('invalid');
      expect(host.querySelector('.error-icon')).toBeTruthy();
      expect(host.querySelector('.success-icon')).toBeNull();
    });
  });

});
