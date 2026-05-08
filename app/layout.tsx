import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MenuCompliance — Calorie Labeling Made Easy",
  description: "Ensure your restaurant menus meet local calorie disclosure laws. Upload menus, select locations, get compliant formats instantly."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f6e9386f-89e7-4f2e-bd0b-1b743b820b06"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">{children}</body>
    </html>
  );
}
