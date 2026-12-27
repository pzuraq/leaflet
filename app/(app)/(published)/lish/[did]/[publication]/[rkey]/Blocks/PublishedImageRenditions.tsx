"use client";

import { ReactNode, useId } from "react";
import { ImageRendition, renditionStyles } from "../imageRenditions";

export function PublishedImageRenditions(props: {
  renditions: ImageRendition[];
  renderRendition: (rendition: ImageRendition) => ReactNode;
}) {
  let id = `i${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  if (props.renditions.length === 1)
    return <>{props.renderRendition(props.renditions[0])}</>;

  return (
    <>
      <style>
        {renditionStyles(
          id,
          props.renditions.map((r) => r.minWidth),
        )}
      </style>
      {props.renditions.map((rendition, i) => (
        <div key={rendition.minWidth} data-rendition={`${id}-${i}`}>
          {props.renderRendition(rendition)}
        </div>
      ))}
    </>
  );
}
