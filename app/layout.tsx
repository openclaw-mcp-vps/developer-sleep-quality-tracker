import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevSleep — Correlate Sleep Quality with Code Quality",
  description: "Track sleep data and correlate it with Git commits, bug rates, and productivity metrics to optimize developer health."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="64fdda60-bf9e-4999-9af5-976b84facac8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
