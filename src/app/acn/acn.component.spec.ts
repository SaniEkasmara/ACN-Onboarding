import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcnComponent } from './acn.component';

describe('AcnComponent', () => {
  let component: AcnComponent;
  let fixture: ComponentFixture<AcnComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcnComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(AcnComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('onSubmit / onEnteredAcnChange', () => {
    it('onSubmit sets isValid from AcnService.validateAcnInput', () => {
      component.enteredAcn = '004085616';
      component.onSubmit();
      expect(component.isValid).toBe('valid');
      component.enteredAcn = '004085617';
      component.onSubmit();
      expect(component.isValid).toBe('invalid');
    });

    it('onEnteredAcnChange resets isValid to idle', () => {
      component.isValid = 'valid';
      component.onEnteredAcnChange();
      expect(component.isValid).toBe('idle');
    });
  });
});
