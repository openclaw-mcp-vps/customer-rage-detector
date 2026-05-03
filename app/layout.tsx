import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Customer Rage Detector — AI detects angry customers before escalation",
  description: "Analyzes support tickets for frustration signals, flags for immediate attention. Real-time rage scores, alerts, and escalation prevention metrics."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="45e340f8-8a2a-4172-9f6d-c9a84df3c9a3"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
