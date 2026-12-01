import { Directive, ElementRef, inject, input } from '@angular/core';

/** Buttons lean gently toward the pointer and settle back on leave. Mouse only. */
@Directive({
  selector: '[hmMagnetic]',
  host: {
    '(pointermove)': 'move($event)',
    '(pointerleave)': 'reset()'
  }
})
export class MagneticDirective {
  /** How far (as a fraction of the pointer's offset) the element follows. */
  readonly strength = input(0.28, { alias: 'hmMagnetic', transform: (v: number | string) => (v === '' ? 0.28 : Number(v)) });
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  move(e: PointerEvent): void {
    if (e.pointerType !== 'mouse') return;
    const r = this.el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * this.strength();
    const y = (e.clientY - (r.top + r.height / 2)) * this.strength();
    this.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  }

  reset(): void {
    this.el.style.transform = '';
  }
}
