import { Navigate, useParams } from "react-router";

import NavbarLargeScreen from "../NavbarLargeScreen";
import NavbarPhone from "../NavbarPhone";
import Footer from "../Footer";
import ScrollExtras from "../ScrollExtras";
import { GuideHero } from "./GuideKit";
import BrandPlaybook from "./BrandPlaybook";
import ReelsKit from "./ReelsKit";
import PartnerKit from "./PartnerKit";

/*
Free guides sent by the Reels DM funnel. The slugs are the links the funnel
sends (see komico-reels-engine/komico.config.ts), so don't rename them.
*/
const guides = {
  "brand-playbook": {
    eyebrow: "Free Guide",
    title: "The Komico Brand Playbook",
    subtitle: "Build a brand people remember in 7 steps, with templates you can fill in today.",
    color: "bg-komico-pink",
    Content: BrandPlaybook,
  },
  "reels-kit": {
    eyebrow: "Free Kit",
    title: "The Scroll-Stopping Reels Kit",
    subtitle: "10 hook templates, a 30-second script, and the shot list we use for product brands.",
    color: "bg-komico-yellow",
    Content: ReelsKit,
  },
  "partner-kit": {
    eyebrow: "For Agencies",
    title: "The White-Label Partner Kit",
    subtitle: "How agencies use Komico as their behind-the-scenes creative team, and how to start.",
    color: "bg-komico-blue",
    Content: PartnerKit,
  },
} as const;

function GuidePage() {
  const { slug } = useParams();
  const guide = guides[slug as keyof typeof guides];
  if (!guide) return <Navigate to="/" replace />;
  const { Content } = guide;

  return (
    <>
      <title>{`${guide.title} | Komico Studio`}</title>
      <meta name="description" content={guide.subtitle} />

      <div className="print:hidden">
        <NavbarLargeScreen />
        <NavbarPhone />
        <ScrollExtras />
      </div>

      <main className="bg-komico-white bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top">
        <GuideHero {...guide} />
        <div className="mx-auto max-w-4xl px-4 pb-20 md:px-6">
          <Content />
        </div>
      </main>

      <Footer className="mb-20 md:mb-0 print:hidden" />
    </>
  );
}

export default GuidePage;
