import { Component } from '@angular/core';

import { RIBBON, STATS } from '../../../../core/data/hima.data';
import { ParallaxDirective } from '../../../../shared/directives/parallax.directive';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'hm-about-section',
  imports: [RevealDirective, ParallaxDirective],
  templateUrl: './about-section.component.html',
  styleUrl: './about-section.component.scss'
})
export class AboutSectionComponent {
  readonly stats = STATS;
  /** Doubled so the marquee loops seamlessly. */
  readonly ribbon = [...RIBBON, ...RIBBON];
}
