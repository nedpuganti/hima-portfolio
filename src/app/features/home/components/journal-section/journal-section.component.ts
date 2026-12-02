import { Component, viewChild } from '@angular/core';

import { INSTAGRAM_TILES, LINKS, Video, VIDEOS } from '../../../../core/data/hima.data';
import { VideoLightboxComponent } from '../../../../shared/components/video-lightbox/video-lightbox.component';
import { CountUpDirective } from '../../../../shared/directives/count-up.directive';
import { MagneticDirective } from '../../../../shared/directives/magnetic.directive';
import { VelocityMarqueeDirective } from '../../../../shared/directives/velocity-marquee.directive';
import { RevealDirective } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'hm-journal-section',
  imports: [RevealDirective, CountUpDirective, MagneticDirective, VideoLightboxComponent, VelocityMarqueeDirective],
  templateUrl: './journal-section.component.html',
  styleUrl: './journal-section.component.scss'
})
export class JournalSectionComponent {
  readonly videos = VIDEOS;
  readonly tiles = INSTAGRAM_TILES;
  /** Two copies back to back, so the strip loops without a seam. */
  readonly strip = [...INSTAGRAM_TILES, ...INSTAGRAM_TILES];
  readonly links = LINKS;
  readonly stats = [
    { value: '18.3K', label: 'Subscribers' },
    { value: '30', label: 'Films' },
    { value: 'ATL', label: 'Home base' }
  ];

  private readonly lightbox = viewChild.required<VideoLightboxComponent>('lightbox');

  /** Plain click plays on the page; Cmd/Ctrl/Shift/middle-click still opens YouTube. */
  play(e: MouseEvent, v: Video): void {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    this.lightbox().open({ id: v.id, title: v.title });
  }

  thumb(id: string): string {
    return `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  }
}
