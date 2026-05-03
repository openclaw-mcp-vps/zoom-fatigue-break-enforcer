import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Break Enforcer — Stop Zoom Fatigue",
  description: "Automatically blocks 5-10 minute breaks between back-to-back video calls. Integrates with Google Calendar and Outlook."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="7df67ae2-6b94-4c0a-b26e-13f0ce03522f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
