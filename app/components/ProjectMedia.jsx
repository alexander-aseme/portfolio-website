import React from 'react';

// Large, centered frame for a project's demo (an iframe, video or image).
// It grows until it is about as tall as the window, so the whole demo stays in view,
// and never gets narrower than the text column on wider screens.
const ProjectMedia = ({ ratio, caption, children }) => (
  <figure className="mb-10">
    <div
      className="mx-auto shadow-lg [&>*]:block [&>*]:w-full [&>*]:h-full"
      style={{ aspectRatio: ratio, width: `min(100%, max(64vw, ${(88 * ratio).toFixed(1)}svh))` }}
    >
      {children}
    </div>
    {caption && (
      <figcaption className="max-w-4xl mx-auto mt-3 text-center text-sm text-gray-500 dark:text-gray-400">
        {caption}
      </figcaption>
    )}
  </figure>
);

export default ProjectMedia;
