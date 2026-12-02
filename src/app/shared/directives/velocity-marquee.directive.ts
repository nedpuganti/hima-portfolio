import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

import { ScrollVelocityService } from '../../core/services/scroll-velocity.service';

/**
 * Put on a marquee's viewport. Its CSS-animated track speeds up while the page scrolls
 * (and runs backwards when scrolling up), and the strip leans a little into the motion,
 * then both settle back. Uses the track's own animation, so the loop never jumps.
 */
@Directive({ selector: '[hmVelocityMarquee]' })
export class VelocityMarqueeDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    const destroyRef = inject(DestroyRef);
    const velocity = inject(ScrollVelocityService);
    afterNextRender(() => {
      const track = this.el.firstElementChild as HTMLElement | null;
      const anim = track?.getAnimations()[0];
      if (!anim) return;
      const off = velocity.subscribe((v) => {
        const boost = Math.max(-4, Math.min(6, v * 0.12));
        anim.playbackRate = 1 + boost; // keeps the current position, so no jump
        this.el.style.transform = `skewX(${Math.max(-6, Math.min(6, -v * 0.15)).toFixed(2)}deg)`;
      });
      destroyRef.onDestroy(off);
    });
  }
}
