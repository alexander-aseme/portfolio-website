import { roboto, play, shareTech } from "./fonts";
import { pageMetadata, siteUrl } from "./siteMetadata";
import "./globals.css";

export const metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata({ path: "/" }),
};

// Runs before first paint so the page never flashes the wrong theme. Uses the saved
// choice if there is one, otherwise the visitor's system preference.
const themeScript = `
  (function () {
    var saved = null;
    try { saved = localStorage.getItem("theme"); } catch (e) {}
    var dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", dark);
  })();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${roboto.className} ${shareTech.className} ${play.className} antialiased bg-white text-black dark:bg-gray-950 dark:text-gray-100`}
      >
        {children}
      </body>
    </html>
  );
}
