import type { Metadata, Viewport } from "next";
import "./globals.css";
import WhatsAppBar from "./Components/WhatsAppBar";
import { ThemeProvider } from "./Components/ThemeProvider";

export const metadata: Metadata = {
  title: "Magray Textiles | Premium Fabrics & Handcrafted Weaves",
  description:
    "Exquisite handwoven fabrics, pure pashmina, silks, and luxury apparel textiles from Magray Textiles.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('magray-theme');
    var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
    var root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="dark h-full antialiased scroll-smooth overflow-x-clip"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-white text-slate-900 dark:bg-[#07060D] dark:text-slate-100 relative overflow-x-clip transition-colors duration-300">
        <ThemeProvider>
          {children}
          <WhatsAppBar />
        </ThemeProvider>
      </body>
    </html>
  );
}
