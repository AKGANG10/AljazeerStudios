import type { Metadata, Viewport } from "next";
import { Archivo, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { SiteExperience } from "@/components/scenes/SiteExperience";
import { site } from "@/content/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Digital product & web development studio`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: "/",
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08090b",
  colorScheme: "dark",
};

// Runs before paint: flags JS + reduced motion so reveal styles never flash.
// Also strips attributes some browser extensions inject into every element
// (e.g. bis_skin_checked), which otherwise break React hydration matching.
// The observer disconnects shortly after load, once hydration is done.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('reduce-motion');
var F=/^(bis_|__processed_)/;function clean(el){if(!el.attributes)return;for(var i=el.attributes.length-1;i>=0;i--){var n=el.attributes[i].name;if(F.test(n))el.removeAttribute(n);}}
function deep(el){clean(el);if(el.querySelectorAll){var all=el.querySelectorAll('*');for(var j=0;j<all.length;j++)clean(all[j]);}}
var mo=new MutationObserver(function(ms){for(var k=0;k<ms.length;k++){var m=ms[k];if(m.type==='attributes'){if(F.test(m.attributeName))m.target.removeAttribute(m.attributeName);}else{for(var a=0;a<m.addedNodes.length;a++){if(m.addedNodes[a].nodeType===1)deep(m.addedNodes[a]);}}}});
mo.observe(d,{childList:true,subtree:true,attributes:true});deep(d);
window.addEventListener('load',function(){setTimeout(function(){mo.disconnect();},4000);});})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="min-h-dvh bg-bg text-ink">
        <a
          href="#main"
          className="label fixed left-4 top-4 z-[70] -translate-y-24 bg-ink px-4 py-3 text-bg transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <SiteExperience />
        <SiteHeader />
        <main id="main" tabIndex={-1} className="relative outline-none">
          {children}
        </main>
        <SiteFooter />
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
