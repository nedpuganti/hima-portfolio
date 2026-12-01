import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';

import { ROLES } from '../../../../core/data/hima.data';
import { MagneticDirective } from '../../../../shared/directives/magnetic.directive';
import { ParallaxDirective } from '../../../../shared/directives/parallax.directive';
import { SilkSceneComponent } from '../silk-scene/silk-scene.component';

@Component({
  selector: 'hm-hero-section',
  imports: [SilkSceneComponent, ParallaxDirective, MagneticDirective],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss'
})
export class HeroSectionComponent {
  readonly roles = ROLES;
  /** Each letter animates in on its own, so the name is split here. */
  readonly first = [...'Hima'];
  readonly last = [...'Manne'];

  /** "Creating beautiful …" cycles through these. */
  readonly words = ['brands', 'spaces', 'stories', 'experiences'];
  readonly word = signal(0);
  readonly prevWord = signal(-1);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const id = setInterval(() => {
        this.prevWord.set(this.word());
        this.word.update((i) => (i + 1) % this.words.length);
      }, 2600);
      destroyRef.onDestroy(() => clearInterval(id));
    });
  }
}
