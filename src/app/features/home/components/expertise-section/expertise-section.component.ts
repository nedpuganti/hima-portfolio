import { Component } from '@angular/core';

import { SERVICES } from '../../../../core/data/hima.data';
import { ScrollFillDirective } from '../../../../shared/directives/scroll-fill.directive';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';
import { TiltDirective } from '../../../../shared/directives/tilt.directive';

@Component({
  selector: 'hm-expertise-section',
  imports: [RevealDirective, TiltDirective, ScrollFillDirective],
  templateUrl: './expertise-section.component.html',
  styleUrl: './expertise-section.component.scss'
})
export class ExpertiseSectionComponent {
  readonly services = SERVICES;
  /** The quote, word by word; `em` words are set in rouge italic. */
  readonly quote = 'Luxury is in each detail, and beauty is in how you live with it.'
    .split(' ')
    .map((text) => ({ text, em: text === 'beauty' }));
}
