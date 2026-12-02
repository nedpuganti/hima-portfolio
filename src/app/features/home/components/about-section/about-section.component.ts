import { Component } from '@angular/core';

import { RIBBON, STATS } from '../../../../core/data/hima.data';
import { CountUpDirective } from '../../../../shared/directives/count-up.directive';
import { ParallaxDirective } from '../../../../shared/directives/parallax.directive';
import { VelocityMarqueeDirective } from '../../../../shared/directives/velocity-marquee.directive';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'hm-about-section',
  imports: [RevealDirective, ParallaxDirective, CountUpDirective, VelocityMarqueeDirective],
  templateUrl: './about-section.component.html',
  styleUrl: './about-section.component.scss'
})
export class AboutSectionComponent {
  readonly stats = STATS;
  /** Doubled so the marquee loops seamlessly. */
  readonly ribbon = [...RIBBON, ...RIBBON];
}
