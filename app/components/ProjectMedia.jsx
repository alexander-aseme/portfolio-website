import React from 'react';

// Frame for a project's demo (an iframe, video or image). It fills the text column, so
// its edges line up with the text.
const ProjectMedia = ({ ratio, caption, children }) => (
  <figure className="mb-10">
    <div
      className="w-full shadow-lg [&>*]:block [&>*]:w-full [&>*]:h-full"
      style={{ aspectRatio: ratio }}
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
