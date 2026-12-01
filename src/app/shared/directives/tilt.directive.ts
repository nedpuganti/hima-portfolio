import { Directive, ElementRef, inject, input } from '@angular/core';

/** Soft 3D tilt toward the pointer on hover. Mouse only; touch screens keep the card flat. */
@Directive({
  selector: '[hmTilt]',
  host: {
    '(pointermove)': 'move($event)',
    '(pointerleave)': 'reset()'
  }
})
export class TiltDirective {
  /** Maximum tilt in degrees. A bare `hmTilt` attribute uses the default. */
  readonly max = input(6, { alias: 'hmTilt', transform: (v: number | string) => (v === '' ? 6 : Number(v)) });
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  move(e: PointerEvent): void {
    if (e.pointerType !== 'mouse') return;
    const r = this.el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    this.el.style.transform = `perspective(900px) rotateX(${(-y * this.max()).toFixed(2)}deg) rotateY(${(x * this.max()).toFixed(2)}deg) translateY(-6px)`;
  }

  reset(): void {
    this.el.style.transform = '';
  }
}
