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

  describe('validateAcnInput', () => {
    it('returns invalid for empty or non-nine-digit input', () => {
      expect(component.validateAcnInput('')).toBe('invalid');
      expect(component.validateAcnInput('   ')).toBe('invalid');
      expect(component.validateAcnInput('12345678')).toBe('invalid');
      expect(component.validateAcnInput('1234567890')).toBe('invalid');
    });
    it('returns invalid when a non-digit is present (after removing spaces only)', () => {
      expect(component.validateAcnInput('12345678a')).toBe('invalid');
      expect(component.validateAcnInput('12-3456789')).toBe('invalid');
    });
    it('allows spaces as grouping and still validates digits', () => {
      expect(component.validateAcnInput('004 085 616')).toBe('valid');
      expect(component.validateAcnInput('005 749 986')).toBe('valid');
      expect(component.validateAcnInput('002 499 998')).toBe('valid');
    });
    it('returns valid for a known-good ACN', () => {
      expect(component.validateAcnInput('004085616')).toBe('valid');
      expect(component.validateAcnInput('005749986')).toBe('valid');
      expect(component.validateAcnInput('002499998')).toBe('valid');
    });
    it('returns invalid when check digit is wrong', () => {
      expect(component.validateAcnInput('004085617')).toBe('invalid');
    });
  });

  describe('validateAcn', () => {
    it('validates checksum for a 9-digit string (caller ensures format)', () => {
      expect(component.validateAcn('000000019')).toBe('valid');
      expect(component.validateAcn('003249992')).toBe('valid');
      expect(component.validateAcn('005749986')).toBe('valid');
    });
  });

  describe('onSubmit / onEnteredAcnChange', () => {
    it('onSubmit sets isValid from validateAcnInput', () => {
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
