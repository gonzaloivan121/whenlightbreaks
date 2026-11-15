import { TestBed } from '@angular/core/testing';
import { AlbumLinkService } from './album-link.service';

describe('AlbumLinkService', () => {
    let service: AlbumLinkService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(AlbumLinkService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });
});
