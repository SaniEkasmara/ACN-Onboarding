import { Component, Query } from '@angular/core';
import { TestBed, ComponentFixture } from '@angular/core/testing';

import { MessageDirective } from './message.directive';

@Component({
  standalone: true,
  imports: [MessageDirective],
  template: '<div *appMessage="isValid"><span class="message">❌</span></div>',
})

class HostComponent {
  isValid = false;
}

describe('Message', () => {
  let fixture: ComponentFixture<HostComponent>;
  let host: HostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
  });

  function update() {
    fixture.detectChanges();
  }

  it('does not show content when appMessage is false', () => {
    host.isValid = false;
    update();
    const div = fixture.nativeElement.querySelector('.message');
    expect(div).toBeNull();
  });

  it('shows content when appMessage is true', () => {
    host.isValid = true;
    update();
    expect(fixture.nativeElement.querySelector('.message')?.textContent).toContain('❌');
  });
})
