import {
  Directive,
  inject,
  Input,
  TemplateRef,
  ViewContainerRef
} from '@angular/core';

@Directive({
  selector: '[appMessage]',
  standalone: true,
})
export class MessageDirective {
  @Input({ alias: 'appMessage' })

  private containerRef = inject<ViewContainerRef>(ViewContainerRef)
  private templateRef = inject<TemplateRef<unknown>>(TemplateRef)

  set appMessage(show: boolean) {
    this.containerRef.clear();
    if (show) {
      this.containerRef.createEmbeddedView(this.templateRef);
    }
  }
}
