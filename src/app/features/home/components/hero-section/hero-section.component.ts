import { Component } from '@angular/core';

import { ROLES } from '../../../../core/data/hima.data';
import { ParallaxDirective } from '../../../../shared/directives/parallax.directive';
import { SilkSceneComponent } from '../silk-scene/silk-scene.component';

@Component({
  selector: 'hm-hero-section',
  imports: [SilkSceneComponent, ParallaxDirective],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss'
})
export class HeroSectionComponent {
  readonly roles = ROLES;
  /** Each letter animates in on its own, so the name is split here. */
  readonly first = [...'Hima'];
  readonly last = [...'Manne'];
}
