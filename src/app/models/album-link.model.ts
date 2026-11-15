import { AlbumID } from "@app/types/album.type";
import { LinkID } from "@app/types/link.type";

/**
 * Represents an `AlbumLink`.
 *
 * @export
 * @interface AlbumLink
 */
export interface AlbumLink {
    /**
     * The unique identifier for the `AlbumLink`.
     *
     * @type {LinkID}
     * @memberof AlbumLink
     */
    id: LinkID;

    /**
     * The label for the `AlbumLink`.
     *
     * @type {string}
     * @memberof AlbumLink
     */
    label: string;

    /**
     * The icon for the `AlbumLink`.
     *
     * @type {string}
     * @memberof AlbumLink
     */
    icon: string;

    /**
     * The URL for the `AlbumLink`.
     *
     * @type {string}
     * @memberof AlbumLink
     */
    url: string;

    /**
     * The unique identifier of the `Album` that this `AlbumLink` is part of.
     *
     * @type {AlbumID}
     * @memberof AlbumLink
     */
    albumId: AlbumID;
    
    /**
     * The date and time when the `AlbumLink` was created.
     *
     * @type {Date}
     * @memberof AlbumLink
     */
    createdAt: Date;

    /**
     * The date and time when the `AlbumLink` was last updated.
     *
     * @type {Date}
     * @memberof AlbumLink
     */
    updatedAt?: Date;
}

/**
 * Type that represents a `CreateAlbumLink` object, which is used to create a new `AlbumLink`.
 *
 * @example
 * const createAlbumLink: CreateAlbumLink = {
 *     label: "Example Album Link",
 *     icon: "exampleIcon",
 *     url: "https://example.com",
 *     albumId: "123e4567-e89b-12d3-a456-426614174000"
 * };
 * @export
 * @type {CreateAlbumLink}
 */
export type CreateAlbumLink = Omit<AlbumLink, 'id' | 'createdAt' | 'updatedAt'>;

/**
 * Type that represents an `UpdateAlbumLink` object, which is used to update an existing `AlbumLink`.
 *
 * @example
 * const updateAlbumLink: UpdateAlbumLink = {
 *     id: "123e4567-e89b-12d3-a456-426614174000",
 *     label: "Updated Album Link",
 *     icon: "updatedIcon",
 *     url: "https://updated.com",
 *     albumId: "123e4567-e89b-12d3-a456-426614174000"
 * };
 * @export
 * @type {UpdateAlbumLink}
 */
export type UpdateAlbumLink = Partial<AlbumLink> & Pick<AlbumLink, 'id'>;

/**
 * Type that represents a `DeleteAlbumLink` object, which is used to delete an existing `AlbumLink`.
 * 
 * @example
 * const deleteAlbumLink: DeleteAlbumLink = {
 *     id: "123e4567-e89b-12d3-a456-426614174000"
 * };
 * @export
 * @type {DeleteAlbumLink}
 */
export type DeleteAlbumLink = Pick<AlbumLink, 'id'>;