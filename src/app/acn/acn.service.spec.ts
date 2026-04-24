import { TestBed } from '@angular/core/testing';

import { AcnService } from './acn.service';

describe('AcnService', () => {
  let service: AcnService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AcnService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('validateAcnInput', () => {
    it('returns invalid for empty or non-nine-digit input', () => {
      expect(service.validateAcnInput('')).toBe('invalid');
      expect(service.validateAcnInput('   ')).toBe('invalid');
      expect(service.validateAcnInput('12345678')).toBe('invalid');
      expect(service.validateAcnInput('1234567890')).toBe('invalid');
    });

    it('returns invalid when a non-digit is present (after removing spaces only)', () => {
      expect(service.validateAcnInput('12345678a')).toBe('invalid');
      expect(service.validateAcnInput('12-3456789')).toBe('invalid');
    });

    it('allows spaces as grouping and still validates digits', () => {
      expect(service.validateAcnInput('004 085 616')).toBe('valid');
      expect(service.validateAcnInput('005 749 986')).toBe('valid');
      expect(service.validateAcnInput('002 499 998')).toBe('valid');
    });

    it('returns valid for a known-good ACN', () => {
      expect(service.validateAcnInput('004085616')).toBe('valid');
      expect(service.validateAcnInput('005749986')).toBe('valid');
      expect(service.validateAcnInput('002499998')).toBe('valid');
    });

    it('returns invalid when check digit is wrong', () => {
      expect(service.validateAcnInput('004085617')).toBe('invalid');
    });
  });

  describe('validateAcn', () => {
    it('validates checksum for a 9-digit string (caller ensures format)', () => {
      expect(service.validateAcn('000000019')).toBe('valid');
      expect(service.validateAcn('003249992')).toBe('valid');
      expect(service.validateAcn('005749986')).toBe('valid');
    });
  });
});
