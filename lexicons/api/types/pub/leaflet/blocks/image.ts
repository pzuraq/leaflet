/**
 * GENERATED CODE - DO NOT MODIFY
 */
import { type ValidationResult, BlobRef } from '@atproto/lexicon'
import { CID } from 'multiformats/cid'
import { validate as _validate } from '../../../../lexicons'
import {
  type $Typed,
  is$typed as _is$typed,
  type OmitKey,
} from '../../../../util'
import type * as PubLeafletRichtextFacet from '../richtext/facet'

const is$typed = _is$typed,
  validate = _validate
const id = 'pub.leaflet.blocks.image'

export interface Main {
  $type?: 'pub.leaflet.blocks.image'
  image: BlobRef
  /** Alt text description of the image, for accessibility. */
  alt?: string
  aspectRatio: AspectRatio
  /** Whether the image should extend to the full width of the container, ignoring padding. */
  fullBleed?: boolean
  /** Display width of the image in pixels, capped at the page width. */
  width?: number
  /** Whether the image should ignore height restrictions. Readers typically constrain images for a good UX, but this setting can hint to them that the author intends for the height to be taller. It may not be fully uncapped, this is up to the reader to decide. */
  uncappedHeight?: boolean
  /** Whether the image can be opened larger, on its own. It can unless this is false, for an image that is only decoration or has nothing more to show. */
  zoomable?: boolean
  caption?: Caption
  /** Variants of the image for different screen sizes. */
  variants?: Variant[]
}

const hashMain = 'main'

export function isMain<V>(v: V) {
  return is$typed(v, id, hashMain)
}

export function validateMain<V>(v: V) {
  return validate<Main & V>(v, id, hashMain)
}

export interface AspectRatio {
  $type?: 'pub.leaflet.blocks.image#aspectRatio'
  width: number
  height: number
}

const hashAspectRatio = 'aspectRatio'

export function isAspectRatio<V>(v: V) {
  return is$typed(v, id, hashAspectRatio)
}

export function validateAspectRatio<V>(v: V) {
  return validate<AspectRatio & V>(v, id, hashAspectRatio)
}

export interface Caption {
  $type?: 'pub.leaflet.blocks.image#caption'
  plaintext: string
  facets?: PubLeafletRichtextFacet.Main[]
}

const hashCaption = 'caption'

export function isCaption<V>(v: V) {
  return is$typed(v, id, hashCaption)
}

export function validateCaption<V>(v: V) {
  return validate<Caption & V>(v, id, hashCaption)
}

/** Image variants are different styles applied at different container sizes. The main image is considered the default and smallest image, and variants are applied when the container is greater than their minWidth. An important note is that the reader should apply these sizes using CSS container queries if the container is not the full width of the window, this way no matter the size of the container, it shows the intended image for that size. */
export interface Variant {
  $type?: 'pub.leaflet.blocks.image#variant'
  /** The minimum width of the image variant, in CSS pixels. */
  minWidth: number
  /** Alternative image for this size, defaults to the block's image. */
  image?: BlobRef
  aspectRatio?: AspectRatio
}

const hashVariant = 'variant'

export function isVariant<V>(v: V) {
  return is$typed(v, id, hashVariant)
}

export function validateVariant<V>(v: V) {
  return validate<Variant & V>(v, id, hashVariant)
}
