import Analytics from "./components/Analytics";
import Motion from "./components/Motion";
import Chatbot from "./components/home/Chatbot";
import { SiteSchema } from "./components/StructuredData";
import { pageDetails, siteUrl } from "./lib/seo";
import "./motion.css";
import "./components/home/chatbot.css";

export const metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Maruti Khapare",
  creator: "Maruti Khapare",
  robots: { index: true, follow: true },
  title: pageDetails.home.title,
  description: pageDetails.home.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap"
        />
      </head>
      <body style={{ margin: 0 }}>
        <SiteSchema />
        {children}
        <Chatbot />
        <Analytics />
        <Motion />
      </body>
    </html>
  );
}
