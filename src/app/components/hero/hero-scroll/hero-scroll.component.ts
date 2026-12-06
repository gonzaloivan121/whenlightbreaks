import { Component, output } from '@angular/core';

import { NgIcon } from '@ng-icons/core';

import { ButtonComponent } from '@components/button/button.component';

@Component({
    selector: 'hero-scroll-component',
    imports: [ButtonComponent, NgIcon],
    templateUrl: './hero-scroll.component.html',
    styleUrl: './hero-scroll.component.css',
})
export class HeroScrollComponent {
    onScrollToNextSection = output<void>();

    ScrollToNextSection(): void {
        this.onScrollToNextSection.emit();
    }
}
