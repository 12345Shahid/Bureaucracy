import type { Metadata } from "next";
import "./globals.css";

// eita holo metadata header
// important jinish
export const metadata: Metadata = {
  title: "Bureaucracy Simulator",
  description: "Get your Existence License here",
};

/*
  EIJE layout file.
  Ekhane shob kichu wrap kora hoy.
  Dont ask why.
*/
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* 
        Body tag er vitore shob thakbe.
        Kintu background hobe kalo default.
      */}
      <body className="antialiased">
        <div className="brutal-border weird-spacing">
          {children}
        </div>
      </body>
    </html>
  );
}
