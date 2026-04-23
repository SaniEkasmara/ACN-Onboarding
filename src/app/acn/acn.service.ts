import { Injectable } from '@angular/core';
import { Status } from './acn.model';

@Injectable({
  providedIn: 'root',
})
export class AcnService {
  private MULTIPLIERS = [8, 7, 6, 5, 4, 3, 2, 1];
  private MODULO = 10;
  
  validateAcnInput(raw: string): Status {
    const normalizedAcn = raw.replace(/\s/g, "");

    if (!/^\d{9}$/.test(normalizedAcn)) return 'invalid'

    return this.validateAcn(normalizedAcn);
  }

  validateAcn(normalizedAcn: string) {
    let total = 0;
    let remainder = 0;
    let lastCharacter = '';

    total = normalizedAcn.split('').reduce((acc, char, index) => {
      if (isNaN(parseInt(char))) {
        return acc;
      }

      if (index === normalizedAcn.length - 1) {
        lastCharacter = char;
        return acc;
      }

      return acc + parseInt(char) * this.MULTIPLIERS[index];
    }, 0);

    remainder = 10 - (total % this.MODULO);

    return remainder === 10 ? lastCharacter === '0' ? 'valid' : 'invalid' : remainder === parseInt(lastCharacter) ? 'valid' : 'invalid';
  }
}
