import { Component } from '@angular/core';

import { INSTAGRAM_TILES, LINKS, VIDEOS } from '../../../../core/data/hima.data';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'hm-journal-section',
  imports: [RevealDirective],
  templateUrl: './journal-section.component.html',
  styleUrl: './journal-section.component.scss'
})
export class JournalSectionComponent {
  readonly videos = VIDEOS;
  readonly tiles = INSTAGRAM_TILES;
  readonly links = LINKS;
  readonly stats = [
    { value: '18.3K', label: 'Subscribers' },
    { value: '30', label: 'Films' },
    { value: 'ATL', label: 'Home base' }
  ];

  thumb(id: string): string {
    return `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  }
}
