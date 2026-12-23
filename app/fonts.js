import { Roboto, Share_Tech, Play } from "next/font/google";

// Kept out of layout.js because client components import these, and Next.js does not
// allow a file that exports `metadata` to be imported by client components.
export const roboto = Roboto({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

export const play = Play({
  subsets: ["latin"],
  weight: "400",
});

export const shareTech = Share_Tech({
  subsets: ["latin"],
  variable: "--font-share-tech",
  weight: "400",
});
