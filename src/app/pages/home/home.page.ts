import { Component, ElementRef, viewChild } from '@angular/core';

import { HeroComponent } from '@components/hero/hero.component';
import { HeroScrollComponent } from '@components/hero/hero-scroll/hero-scroll.component';

import { YouTubeSection } from '@sections/youtube/youtube.section';
import { SpotifySection } from '@sections/spotify/spotify.section';
import { AboutSection } from '@sections/about/about.section';

@Component({
    selector: 'home-page',
    imports: [
        HeroComponent,
        HeroScrollComponent,
        YouTubeSection,
        SpotifySection,
        AboutSection,
    ],
    templateUrl: './home.page.html',
    styleUrl: './home.page.css',
})
export class HomePage {
    private readonly nextSection = viewChild.required<ElementRef<HTMLElement>>('nextSection');

    ScrollToNextSection(): void {
        this.nextSection().nativeElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    }
}
