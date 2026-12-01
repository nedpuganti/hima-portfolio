import { Component } from '@angular/core';

import { SERVICES } from '../../../../core/data/hima.data';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';
import { TiltDirective } from '../../../../shared/directives/tilt.directive';

@Component({
  selector: 'hm-expertise-section',
  imports: [RevealDirective, TiltDirective],
  templateUrl: './expertise-section.component.html',
  styleUrl: './expertise-section.component.scss'
})
export class ExpertiseSectionComponent {
  readonly services = SERVICES;
}
