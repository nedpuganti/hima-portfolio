import { Component } from '@angular/core';

import { AboutSectionComponent } from './components/about-section/about-section.component';
import { ContactSectionComponent } from './components/contact-section/contact-section.component';
import { ExpertiseSectionComponent } from './components/expertise-section/expertise-section.component';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { JournalSectionComponent } from './components/journal-section/journal-section.component';
import { JourneySectionComponent } from './components/journey-section/journey-section.component';

@Component({
  selector: 'hm-home-page',
  imports: [
    HeroSectionComponent,
    AboutSectionComponent,
    ExpertiseSectionComponent,
    JournalSectionComponent,
    JourneySectionComponent,
    ContactSectionComponent
  ],
  template: `
    <hm-hero-section />
    <hm-about-section />
    <hm-expertise-section />
    <hm-journal-section />
    <hm-journey-section />
    <hm-contact-section />
  `
})
export class HomePageComponent {}
