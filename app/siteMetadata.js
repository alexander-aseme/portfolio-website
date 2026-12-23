export const siteName = "Alexander Aseme";

export const siteDescription =
  "Portfolio of Alexander Aseme, a game developer and graphics programmer based in Los Angeles.";

// Link previews need absolute URLs. Vercel sets this variable to the production domain,
// so a custom domain is picked up automatically.
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://portfolio-website-tau-five-45.vercel.app";

// Builds the tab title and link preview for a page. Leave `title` out for the home page.
export function pageMetadata({ title, description = siteDescription, path }) {
  const fullTitle = title ? `${title} -- ${siteName}` : siteName;
  const image = { url: "/og-image.png", width: 1200, height: 630, alt: siteName };

  return {
    title: fullTitle,
    description,
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName,
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
