import { Directive, effect, inject, Input, input, TemplateRef, untracked, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appMessage]',
  standalone: true,
})
export class MessageDirective {
  // statusCheck = input(false, { 'alias': 'appMessage' });
  private containerRef = inject<ViewContainerRef>(ViewContainerRef)
  private templateRef = inject<TemplateRef<unknown>>(TemplateRef)
  @Input({ alias: 'appMessage' })
  set appMessage(show: boolean) {
    this.containerRef.clear();
    if (show) {
      this.containerRef.createEmbeddedView(this.templateRef);
    }
  }
  // constructor() {
  //   effect(() => {
  //     const toRender = this.statusCheck() === true;
  //     untracked(() => {
  //       this.containerRef.clear();
  //       if (toRender) this.containerRef.createEmbeddedView(this.templateRef);
  //     })
  //   })
  // }
}
