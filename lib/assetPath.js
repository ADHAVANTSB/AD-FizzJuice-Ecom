// Next's basePath does not rewrite runtime asset URLs, so prefix them here.
export const assetPath = (path) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
