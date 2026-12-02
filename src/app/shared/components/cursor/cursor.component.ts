import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';

/**
 * A rouge dot and a trailing ring that replace the pointer on mouse devices. The ring grows
 * over links and buttons, and shows a label over anything with `data-cursor="View"` (etc.).
 * Touch screens, keyboards and reduced-motion visitors keep the normal cursor.
 */
@Component({
  selector: 'hm-cursor',
  template: `
    <div class="ring" #ring [class.ring--link]="mode() === 'link'" [class.ring--label]="label()">
      <span>{{ label() }}</span>
    </div>
    <div class="dot" #dot></div>
  `,
  styles: `
    :host {
      position: fixed;
      inset: 0;
      z-index: 200;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.3s;
    }
    :host(.on) {
      opacity: 1;
    }
    .dot,
    .ring {
      position: fixed;
      top: 0;
      left: 0;
      border-radius: 50%;
      will-change: transform;
    }
    .dot {
      margin: -3px 0 0 -3px;
      background: var(--rouge);
      width: 6px;
      height: 6px;
    }
    .ring {
      display: grid;
      place-items: center;
      margin: -18px 0 0 -18px;
      border: 1px solid rgba(140, 28, 43, 0.5);
      width: 36px;
      height: 36px;
      transition:
        width 0.35s var(--ease),
        height 0.35s var(--ease),
        margin 0.35s var(--ease),
        background 0.35s,
        border-color 0.35s;
    }
    .ring span {
      opacity: 0;
      color: #fff;
      font-weight: 600;
      font-size: 0.62rem;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      transition: opacity 0.25s;
    }
    .ring--link {
      margin: -28px 0 0 -28px;
      border-color: rgba(140, 28, 43, 0.25);
      background: rgba(246, 220, 219, 0.35);
      width: 56px;
      height: 56px;
    }
    .ring--label {
      margin: -44px 0 0 -44px;
      border-color: transparent;
      background: var(--rouge);
      width: 88px;
      height: 88px;
    }
    .ring--label span {
      opacity: 1;
    }
    /* Over rouge areas (data-cursor-light) the cursor turns white so it never disappears. */
    :host(.light) .dot {
      background: #fff;
    }
    :host(.light) .ring {
      border-color: rgba(255, 255, 255, 0.75);
    }
    :host(.light) .ring--link {
      border-color: rgba(255, 255, 255, 0.5);
      background: rgba(255, 255, 255, 0.18);
    }
    :host(.light) .ring--label {
      background: #fff;
    }
    :host(.light) .ring--label span {
      color: var(--rouge);
    }
  `,
  host: { '[class.on]': 'active()', '[class.light]': 'light()', 'aria-hidden': 'true' }
})
export class CursorComponent {
  readonly active = signal(false);
  readonly mode = signal<'none' | 'link'>('none');
  readonly label = signal('');
  /** True over rouge areas, where a rouge cursor would vanish. */
  readonly light = signal(false);

  private readonly dot = viewChild.required<ElementRef<HTMLElement>>('dot');
  private readonly ring = viewChild.required<ElementRef<HTMLElement>>('ring');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (!matchMedia('(pointer: fine) and (hover: hover)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const root = document.documentElement;
      root.classList.add('has-cursor');
      const dot = this.dot().nativeElement;
      const ring = this.ring().nativeElement;
      const target = { x: innerWidth / 2, y: innerHeight / 2 };
      const ringPos = { ...target };
      let frame = 0;

      const loop = () => {
        ringPos.x += (target.x - ringPos.x) * 0.18;
        ringPos.y += (target.y - ringPos.y) * 0.18;
        ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
        frame = requestAnimationFrame(loop);
      };

      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        target.x = e.clientX;
        target.y = e.clientY;
        dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        if (!this.active()) this.active.set(true);
        const el = e.target instanceof Element ? e.target : null;
        const labelled = el?.closest<HTMLElement>('[data-cursor]');
        this.label.set(labelled?.dataset['cursor'] ?? '');
        this.light.set(!!el?.closest('[data-cursor-light], .btn-fill'));
        this.mode.set(!labelled && el?.closest('a, button, [role="button"]') ? 'link' : 'none');
      };
      const onLeave = () => this.active.set(false);

      addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerleave', onLeave);
      frame = requestAnimationFrame(loop);

      destroyRef.onDestroy(() => {
        cancelAnimationFrame(frame);
        removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerleave', onLeave);
        root.classList.remove('has-cursor');
      });
    });
  }
}
