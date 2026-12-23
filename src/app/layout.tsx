import "@/styles/globals.css";
import { hostGrotesk } from "@/constants/font";
import { Navbar } from "@/components";

export const metadata = {
  title: "Muhammad Rizki Al-Fathir — Backend & ML Engineer",
  description:
    "Backend and ML Engineer building high-throughput data platforms, agentic AI pipelines, and full-stack apps.",
};

export const viewport = { viewportFit: "cover" as const };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={hostGrotesk.variable}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
