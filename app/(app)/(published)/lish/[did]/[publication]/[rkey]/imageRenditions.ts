import { PubLeafletBlocksImage } from "lexicons/api";

export type ImageRendition = {
  image: PubLeafletBlocksImage.Main["image"];
  aspectRatio?: PubLeafletBlocksImage.AspectRatio;
  minWidth: number;
};

// The block's own image, then each variant from the narrowest to the widest.
// minWidth ends up in a stylesheet, so anything but a positive integer is
// dropped.
export function imageRenditions(
  block: PubLeafletBlocksImage.Main,
): ImageRendition[] {
  let renditions: ImageRendition[] = [
    { image: block.image, aspectRatio: block.aspectRatio, minWidth: 0 },
  ];

  let variants = [...(block.variants ?? [])].sort(
    (a, b) => a.minWidth - b.minWidth,
  );
  for (let variant of variants) {
    if (!Number.isInteger(variant.minWidth)) continue;
    if (variant.minWidth <= renditions[renditions.length - 1].minWidth)
      continue;

    renditions.push({
      image: variant.image ?? block.image,
      aspectRatio:
        variant.aspectRatio ?? (variant.image ? undefined : block.aspectRatio),
      minWidth: variant.minWidth,
    });
  }

  return renditions;
}

// Shows the widest rendition its container has room for.
export function renditionStyles(id: string, minWidths: number[]): string {
  return minWidths
    .map((minWidth, i) => {
      let rendition = `[data-rendition=${id}-${i}]`;
      if (i === 0) return `${rendition}{display:contents}`;

      return `${rendition}{display:none}@container (min-width:${minWidth}px){[data-rendition=${id}-${i - 1}]{display:none}${rendition}{display:contents}}`;
    })
    .join("");
}
