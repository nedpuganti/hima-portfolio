import { Injectable } from '@angular/core';

/**
 * Smoothed page-scroll velocity (pixels per frame, signed: + down, − up) that decays back
 * to 0 when scrolling stops. One shared loop for every subscriber; it runs only while
 * something is listening, and never for reduced-motion visitors.
 */
@Injectable({ providedIn: 'root' })
export class ScrollVelocityService {
  private readonly listeners = new Set<(v: number) => void>();
  private frame = 0;
  private lastY = 0;
  private velocity = 0;

  subscribe(fn: (v: number) => void): () => void {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => undefined;
    this.listeners.add(fn);
    if (this.listeners.size === 1) this.start();
    return () => {
      this.listeners.delete(fn);
      if (!this.listeners.size) cancelAnimationFrame(this.frame);
    };
  }

  private start(): void {
    this.lastY = scrollY;
    const loop = () => {
      const y = scrollY;
      const delta = y - this.lastY;
      this.lastY = y;
      // Follow the scroll quickly, fall back to rest gently.
      this.velocity += (delta - this.velocity) * (Math.abs(delta) > Math.abs(this.velocity) ? 0.35 : 0.08);
      if (Math.abs(this.velocity) < 0.01) this.velocity = 0;
      this.listeners.forEach((fn) => fn(this.velocity));
      this.frame = requestAnimationFrame(loop);
    };
    this.frame = requestAnimationFrame(loop);
  }
}
