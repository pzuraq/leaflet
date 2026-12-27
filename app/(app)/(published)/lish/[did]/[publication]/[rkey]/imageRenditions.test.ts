import { describe, expect, test } from "vitest";
import { PubLeafletBlocksImage } from "lexicons/api";
import { collectPostImages } from "./collectPostImages";
import { imageRenditions, renditionStyles } from "./imageRenditions";

const blob = (cid: string): any => ({
  $type: "blob",
  ref: { $link: cid },
  mimeType: "image/png",
  size: 1,
});

const block = (
  fields: Partial<PubLeafletBlocksImage.Main> = {},
): PubLeafletBlocksImage.Main & { $type: "pub.leaflet.blocks.image" } => ({
  $type: "pub.leaflet.blocks.image",
  image: blob("base"),
  aspectRatio: { width: 300, height: 400 },
  ...fields,
});

const summary = (fields: Partial<PubLeafletBlocksImage.Main>) =>
  imageRenditions(block(fields)).map((r) => [
    r.minWidth,
    (r.image.ref as any).$link,
    r.aspectRatio && `${r.aspectRatio.width}x${r.aspectRatio.height}`,
  ]);

describe("imageRenditions", () => {
  test("a plain image is its only rendition", () => {
    expect(summary({})).toEqual([[0, "base", "300x400"]]);
  });

  test("variants go from narrowest to widest and fill in what they leave out", () => {
    expect(
      summary({
        variants: [
          { minWidth: 900, image: blob("wide") },
          { minWidth: 600, aspectRatio: { width: 2, height: 1 } },
          { minWidth: 700 },
        ],
      }),
    ).toEqual([
      [0, "base", "300x400"],
      [600, "base", "2x1"],
      [700, "base", "300x400"],
      [900, "wide", undefined],
    ]);
  });

  test("unusable and repeated widths are dropped", () => {
    const minWidths: any[] = [600, 600, 0, -5, 1.5, "1px){}", undefined];

    expect(
      summary({ variants: minWidths.map((minWidth) => ({ minWidth })) }).map(
        ([minWidth]) => minWidth,
      ),
    ).toEqual([0, 600]);
  });
});

test("renditionStyles needs no escaping inside a style tag", () => {
  expect(renditionStyles("i1", [0, 600, 900])).not.toMatch(/[<>&"']/);
});

test("the lightbox knows each rendition and what can't be zoomed", () => {
  const images = collectPostImages(
    {
      $type: "pub.leaflet.pages.linearDocument",
      blocks: [
        {
          block: block({ variants: [{ minWidth: 600, image: blob("wide") }] }),
        },
        { block: block({ zoomable: false }) },
      ],
    },
    "did:plc:test",
  );

  expect(images.map((i) => i.zoomable)).toEqual([true, false]);
  expect(images[0].renditions?.map((r) => r.cid)).toEqual(["base", "wide"]);
  expect(images[1].renditions).toBeUndefined();
});
