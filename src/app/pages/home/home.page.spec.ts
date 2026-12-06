import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomePage } from './home.page';

describe('HomePage', () => {
    let component: HomePage;
    let fixture: ComponentFixture<HomePage>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [HomePage],
        }).compileComponents();

        fixture = TestBed.createComponent(HomePage);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should smoothly scroll to the next section', () => {
        const nextSection = (fixture.nativeElement as HTMLElement).querySelector('youtube-section')?.parentElement;
        if (!nextSection) {
            throw new Error('YouTube section should be rendered');
        }

        let scrollOptions: ScrollIntoViewOptions | undefined;
        nextSection.scrollIntoView = (options?: ScrollIntoViewOptions) => {
            scrollOptions = options;
        };

        component.ScrollToNextSection();

        expect(scrollOptions).toEqual({ behavior: 'smooth', block: 'start' });
    });
});
