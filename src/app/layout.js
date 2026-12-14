// Fonts are bundled from npm (@fontsource), so the site never calls Google Fonts.
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";

export const metadata = {
  title: "Shreyas Inamdar · Senior Frontend Engineer",
  description:
    "Senior Frontend Engineer in Pune, India. React, Vue.js and microfrontend architecture, with five-plus years of modernising legacy apps.",
  openGraph: {
    title: "Shreyas Inamdar · Senior Frontend Engineer",
    description: "React, Vue.js and microfrontend architecture. Five-plus years of turning old code into products teams enjoy working on.",
    type: "website",
  },
};

export const viewport = { themeColor: "#050B12" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
