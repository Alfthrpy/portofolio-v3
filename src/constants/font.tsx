import localFont from "next/font/local";

// Host Grotesk (OFL), latin subset. Self-hosted because the font list bundled
// with Next 14 does not include it yet.
export const hostGrotesk = localFont({
  src: "../fonts/HostGrotesk-latin.woff2",
  weight: "400 600",
  variable: "--font-host-grotesk",
  display: "swap",
});
