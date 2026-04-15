import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "SnetchCode – Code. Compete. Conquer.",
  description:
    "SnetchCode is a competitive coding platform with AI-powered hints, real-time leaderboards, and a secure judge system. Solve problems, compete in contests, and grow your skills.",
  keywords: ["competitive coding", "leetcode clone", "coding challenges", "snetchcode"],
  openGraph: {
    title: "SnetchCode – Code. Compete. Conquer.",
    description: "AI-powered competitive coding platform",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#111118",
              color: "#e2e8f0",
              border: "1px solid #1e1e2e",
              fontFamily: "Inter, sans-serif",
              fontSize: "0.875rem",
            },
            success: { iconTheme: { primary: "#00ff88", secondary: "#0a0a0f" } },
            error:   { iconTheme: { primary: "#f87171", secondary: "#0a0a0f" } },
          }}
        />
        {children}
      </body>
    </html>
  );
}
