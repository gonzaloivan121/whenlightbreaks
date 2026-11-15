import { Service } from '@angular/core';

import { AlbumLink, CreateAlbumLink, DeleteAlbumLink, UpdateAlbumLink } from '@models/album-link.model';

import { LinkID, ParseLinkID } from '@app/types/link.type';
import { AlbumID, ParseAlbumID } from '@app/types/album.type';

import { NotFoundError } from '@app/errors';

/**
 * Service for managing `AlbumLink` data.
 *
 * @export
 * @class AlbumLinkService
 */
@Service()
export class AlbumLinkService {
    /**
     * The list of `AlbumLink` instances.
     *
     * @private
     * @type {AlbumLink[]}
     * @memberof AlbumLinkService
     */
    private readonly links: AlbumLink[] = [
        {
            id: ParseLinkID('aaff7713-5213-4ba1-8b02-25c4393dcbec'),
            label: 'YouTube Video',
            icon: 'ionLogoYoutube',
            url: 'https://www.youtube.com/watch?v=yduB0xUIfGg',
            albumId: ParseAlbumID('a8c171e2-aa8d-4b27-ab1f-29d8a6e86aa2'),
            createdAt: new Date(),
        },
        {
            id: ParseLinkID('cf7856e0-02be-46a3-9a1f-f10107f1201a'),
            label: 'Spotify',
            icon: 'simpleSpotify',
            url: 'https://open.spotify.com/track/3RikTRSVoKaJkQUw5Cyutu',
            albumId: ParseAlbumID('a8c171e2-aa8d-4b27-ab1f-29d8a6e86aa2'),
            createdAt: new Date(),
        },
        {
            id: ParseLinkID('62e69b04-2fb4-43ac-b344-33de3f966e2f'),
            label: 'Apple Music',
            icon: 'simpleApplemusic',
            url: 'https://music.apple.com/song/pre-human-state/6819714262',
            albumId: ParseAlbumID('a8c171e2-aa8d-4b27-ab1f-29d8a6e86aa2'),
            createdAt: new Date(),
        },
        {
            id: ParseLinkID('114d73d0-2ad9-4144-b8a0-4a5dc159d51c'),
            label: 'YouTube Music',
            icon: 'simpleYoutubemusic',
            url: 'https://music.youtube.com/watch?v=fj3KzEVl6qc',
            albumId: ParseAlbumID('a8c171e2-aa8d-4b27-ab1f-29d8a6e86aa2'),
            createdAt: new Date(),
        },
        {
            id: ParseLinkID('394a64c9-4423-4b37-b99a-d70d359cb522'),
            label: 'Amazon Music',
            icon: 'ionLogoAmazon',
            url: 'https://music.amazon.com/tracks/B0HM4439TW',
            albumId: ParseAlbumID('a8c171e2-aa8d-4b27-ab1f-29d8a6e86aa2'),
            createdAt: new Date(),
        },
        {
            id: ParseLinkID('25b8d6ab-b0a0-478d-91a0-6b200c844e31'),
            label: 'Deezer',
            icon: 'simpleDeezer',
            url: 'https://www.deezer.com/track/4331338342',
            albumId: ParseAlbumID('a8c171e2-aa8d-4b27-ab1f-29d8a6e86aa2'),
            createdAt: new Date(),
        },
        {
            id: ParseLinkID('c8cbc009-bc53-4bfa-ad2e-6ea04906cb04'),
            label: 'Tidal',
            icon: 'simpleTidal',
            url: 'https://tidal.com/track/567601109',
            albumId: ParseAlbumID('a8c171e2-aa8d-4b27-ab1f-29d8a6e86aa2'),
            createdAt: new Date(),
        },
        {
            id: ParseLinkID('70d0d62c-40d8-4b81-b940-d710a3bcddb8'),
            label: 'Pandora',
            icon: 'simplePandora',
            url: 'https://www.pandora.com/artist/when-light-breaks/pre-human-state/pre-human-state/TRJprhVl9gx7frq',
            albumId: ParseAlbumID('a8c171e2-aa8d-4b27-ab1f-29d8a6e86aa2'),
            createdAt: new Date(),
        },
    ];

    /**
     * Creates a new `AlbumLink` instance and adds it to the list of links.
     *
     * @param {CreateAlbumLink} createLink - The `CreateAlbumLink` object containing the data for the new `AlbumLink` instance.
     * @returns {Promise<AlbumLink>} A promise that resolves with the newly created `AlbumLink` instance.
     * @memberof AlbumLinkService
     */
    public CreateLink(createLink: CreateAlbumLink): Promise<AlbumLink> {
        return new Promise<AlbumLink>((resolve) => {
            const link: AlbumLink = {
                id: ParseLinkID(crypto.randomUUID()),
                label: createLink.label,
                icon: createLink.icon,
                url: createLink.url,
                albumId: createLink.albumId,
                createdAt: new Date(),
            };

            this.links.push(link);
            resolve(link);
        });
    }

    /**
     * Retrieves a list of all `AlbumLink` instances.
     *
     * @returns {Promise<AlbumLink[]>} A promise that resolves with the list of all `AlbumLink` instances.
     * @memberof AlbumLinkService
     */
    public GetLinks(): Promise<AlbumLink[]> {
        return new Promise<AlbumLink[]>((resolve) => {
            resolve(this.links);
        });
    }

    /**
     * Retrieves an `AlbumLink` instance by its unique identifier.
     *
     * @param {LinkID} id - The unique identifier of the `AlbumLink` instance to retrieve.
     * @throws {NotFoundError} If the `AlbumLink` instance with the specified `id` does not exist.
     * @returns {Promise<AlbumLink>} A promise that resolves with the `AlbumLink` instance.
     * @memberof AlbumLinkService
     */
    public GetLinkById(id: LinkID): Promise<AlbumLink> {
        return new Promise<AlbumLink>((resolve, reject) => {
            const link = this.FindLinkById(id);

            if (!link) {
                reject(new NotFoundError(`AlbumLink with id '${id}' not found.`));
                return;
            }

            resolve(link);
        });
    }

    /**
     * Retrieves a list of all `AlbumLink` instances associated with a specific `Album`.
     *
     * @param {AlbumID} albumId - The unique identifier of the `Album` that this `AlbumLink` is part of.
     * @returns {Promise<AlbumLink[]>} A promise that resolves with the list of all `AlbumLink` instances.
     * @memberof AlbumLinkService
     */
    public GetLinksByAlbumId(albumId: AlbumID): Promise<AlbumLink[]> {
        return new Promise<AlbumLink[]>((resolve) => {
            const links = this.FilterLinksByAlbumId(albumId);
            resolve(links);
        });
    }

    /**
     * Updates an existing `AlbumLink` instance with new data.
     *
     * @param {UpdateAlbumLink} updateAlbumLink - The `UpdateAlbumLink` object containing the updated data for the `AlbumLink` instance.
     * @throws {NotFoundError} If the `AlbumLink` instance with the specified `id` does not exist.
     * @returns {Promise<AlbumLink>} A promise that resolves with the updated `AlbumLink` instance.
     * @memberof AlbumLinkService
     */
    public UpdateLink(updateLink: UpdateAlbumLink): Promise<AlbumLink> {
        return new Promise<AlbumLink>((resolve, reject) => {
            const link = this.FindLinkById(updateLink.id);

            if (!link) {
                reject(new NotFoundError(`AlbumLink with id '${updateLink.id}' not found.`));
                return;
            }

            if (updateLink.label !== undefined) {
                link.label = updateLink.label;
            }

            if (updateLink.icon !== undefined) {
                link.icon = updateLink.icon;
            }

            if (updateLink.url !== undefined) {
                link.url = updateLink.url;
            }

            if (updateLink.albumId !== undefined) {
                link.albumId = updateLink.albumId;
            }

            link.updatedAt = new Date();
            resolve(link);
        });
    }

    /**
     * Deletes an existing `AlbumLink` instance.
     *
     * @param {DeleteAlbumLink} deleteLink - The `DeleteAlbumLink` object containing the unique identifier of the `AlbumLink` instance to delete.
     * @throws {NotFoundError} If the `AlbumLink` instance with the specified `id` does not exist.
     * @returns {Promise<void>} A promise that resolves when the `AlbumLink` instance is deleted.
     * @memberof AlbumLinkService
     */
    public DeleteLink(deleteLink: DeleteAlbumLink): Promise<void> {
        return new Promise<void>((resolve, reject) => {
            const index = this.FindLinkIndexById(deleteLink.id);

            if (index === -1) {
                reject(new NotFoundError(`AlbumLink with id '${deleteLink.id}' not found.`));
                return;
            }

            this.links.splice(index, 1);
            resolve();
        });
    }

    /**
     * Finds a `AlbumLink` instance by its unique identifier.
     *
     * @private
     * @param {LinkID} id - The unique identifier of the `AlbumLink` instance to find.
     * @returns {AlbumLink | undefined} The `AlbumLink` instance if found, otherwise `undefined`.
     * @memberof AlbumLinkService
     */
    private FindLinkById(id: LinkID): AlbumLink | undefined {
        return this.links.find((link) => link.id === id);
    }

    /**
     * Filters all `AlbumLink` instances associated with a specific `Album`.
     *
     * @private
     * @param {AlbumID} albumId - The unique identifier of the `Album` that this `AlbumLink` is part of.
     * @returns {AlbumLink[]} The list of all `AlbumLink` instances associated with the specified `Album`.
     * @memberof AlbumLinkService
     */
    private FilterLinksByAlbumId(albumId: AlbumID): AlbumLink[] {
        return this.links.filter((link) => link.albumId === albumId);
    }

    /**
     * Finds the index of a `AlbumLink` instance by its unique identifier.
     *
     * @private
     * @param {LinkID} id - The unique identifier of the `AlbumLink` instance to find.
     * @returns {number} The index of the `AlbumLink` instance if found, otherwise `-1`.
     * @memberof AlbumLinkService
     */
    private FindLinkIndexById(id: LinkID): number {
        return this.links.findIndex((link) => link.id === id);
    }
}
