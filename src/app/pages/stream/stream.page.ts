import { Component, computed, inject, resource } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { NgIcon } from '@ng-icons/core';

import { AlbumCode, ParseAlbumCode } from '@app/types/album.type';

import { AlbumService } from '@services/album/album.service';
import { AlbumLinkService } from '@services/album-link/album-link.service';
import { AnalyticsService } from '@services/analytics/analytics.service';

import { ButtonComponent } from '@components/button/button.component';

import { Link } from '@models/link.model';

@Component({
    imports: [NgIcon, ButtonComponent],
    selector: 'stream-page',
    styleUrl: './stream.page.css',
    templateUrl: './stream.page.html',
})
export class StreamPage {
    private readonly albumService: AlbumService = inject(AlbumService);
    private readonly albumLinkService: AlbumLinkService = inject(AlbumLinkService);
    private readonly analytics: AnalyticsService = inject(AnalyticsService);
    private readonly route = inject(ActivatedRoute);

    readonly albumCode: AlbumCode;

    albumResource = resource({
        params: () => this.albumCode,
        loader: ({ params: albumCode }) => this.albumService.GetAlbumByCode(albumCode),
    });
    hasAlbum = computed(() => this.albumResource.hasValue());
    album = computed(() => this.albumResource.value());

    linksResource = resource({
        params: () => this.album(),
        loader: ({ params: album }) =>
            album ? this.albumLinkService.GetLinksByAlbumId(album.id) : Promise.resolve([]),
    });
    hasLinks = computed(() => this.linksResource.hasValue());
    links = computed(() => this.linksResource.value());

    constructor() {
        const albumCode = this.route.snapshot.paramMap.get('code') ?? '';
        this.albumCode = ParseAlbumCode(albumCode);
    }

    OpenLink(link: Link): void {
        this.analytics.TrackEvent('open_stream_link', {
            category: 'stream',
            location: 'stream_page',
            title: this.album()!.title,
            platform: link.label,
        });

        window.open(link.url, '_blank');
    }
}
