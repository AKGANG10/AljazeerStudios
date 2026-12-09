import { Hero } from "@/components/hero/Hero";
import { SceneDirector } from "@/components/scenes/SceneDirector";
import { HomeMotion } from "@/components/scenes/HomeMotion";
import { Positioning } from "@/components/sections/Positioning";
import { Capabilities } from "@/components/sections/Capabilities";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Process } from "@/components/sections/Process";
import { Studio } from "@/components/sections/Studio";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Reveals } from "@/components/ui/Reveals";
import { site } from "@/content/site";

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/aljazeer-mark.svg`,
  description: site.description,
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }} />
      <SceneDirector preset="home" />
      <Hero />
      <Positioning />
      <Capabilities />
      <SelectedWork />
      <Process />
      <Studio />
      <ContactCTA immersive />
      <HomeMotion />
      <Reveals />
    </>
  );
}
