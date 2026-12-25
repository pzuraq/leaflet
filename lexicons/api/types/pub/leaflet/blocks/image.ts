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
  /** Whether the image should be drawn at its whole height, however tall, where a reader would otherwise limit how tall an image is. */
  uncappedHeight?: boolean
  caption?: Caption
  crop?: AspectRatio
  /** Other renderings of the image, for a figure wider than the narrowest. The block's own image, aspectRatio and crop are the base, drawn where no variant applies; a reader that ignores variants draws only the base. */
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

/** A rendering of the image for a wider figure. The figure's width is set by the block's width and fullBleed alone, never by a variant, and the widest variant that fits it is the one drawn. */
export interface Variant {
  $type?: 'pub.leaflet.blocks.image#variant'
  /** The width of the figure, in CSS pixels, from which this is drawn. At most one variant per width. */
  minWidth: number
  /** Defaults to the block's image. */
  image?: BlobRef
  aspectRatio?: AspectRatio
  crop?: AspectRatio
}

const hashVariant = 'variant'

export function isVariant<V>(v: V) {
  return is$typed(v, id, hashVariant)
}

export function validateVariant<V>(v: V) {
  return validate<Variant & V>(v, id, hashVariant)
}
