import {
  DestroyRef,
  Directive,
  effect,
  inject,
  input,
  Input,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';

@Directive({
  selector: '[appMessage]',
  standalone: true,
})
export class MessageDirective {
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly templateRef = inject(TemplateRef<unknown>);
  private readonly destroyRef = inject(DestroyRef);
  
  status = input(false, { alias: 'appMessage' });
  constructor() {
    const effectInstance = effect(() => {
      this.viewContainer.clear();
      if (this.status()) {
        this.viewContainer.createEmbeddedView(this.templateRef);
      }
    });

    this.destroyRef.onDestroy(() => {
      effectInstance.destroy();
    });
  }
}
