import {
  PaletteIcon,
  FilmReelIcon,
  MegaphoneIcon,
  CodeIcon,
} from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

import Reveal from "./Reveal";

const services = [
  {
    title: "Complete Brand Identity Building",
    text: "From scratch or refining your entire visual branding with bold, strategic design. We craft cohesive identities that make your business stand out and leave a lasting impression.",
    Icon: PaletteIcon,
    color: "bg-komico-blue",
    span: "lg:col-span-7",
  },
  {
    title: "Social Media & Short-Form Reels",
    text: "Upgrading your digital presence with eye-catching posts and dynamic, fast-paced videos. We handle the content and strategy to engage your audience and build powerful brand awareness.",
    Icon: FilmReelIcon,
    color: "bg-komico-pink",
    span: "lg:col-span-5",
  },
  {
    title: "Targeted Meta Advertising",
    text: "Deploying high-converting ad campaigns across Facebook and Instagram. We leverage data-driven strategies to reach your exact target market and consistently drive new clients to your business.",
    Icon: MegaphoneIcon,
    color: "bg-komico-purple",
    span: "lg:col-span-5",
  },
  {
    title: "Websites & Business Automation",
    text: "We create custom websites and the automations that run your business in the background, from lead follow-ups to abandoned-cart and repeat-purchase emails. Smart systems that save you time and scale with your growth.",
    Icon: CodeIcon,
    color: "bg-komico-black",
    span: "lg:col-span-7",
  },
];

function Services() {
  return (
    <section className="bg-komico-white flex justify-center bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top px-6 py-20">
      <div className="w-full max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-header text-komico-yellow komico-text-shadow-komico-blue text-4xl md:text-5xl">
            Upgrade Your Digital Presence to Scale Your Business
          </h2>
          <p className="mt-6 text-lg">
            We build cohesive brand identities, produce reels and launch
            high-converting Meta ads, plus develop websites and automations,
            everything a growing brand needs to stand out.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-12">
          {services.map(({ title, text, Icon, color, span }, index) => (
            <Reveal
              key={title}
              from="pop"
              delay={(index % 2) * 140}
              className={span}
            >
              <article
                className={cn(
                  "group border-komico-black relative h-full overflow-hidden rounded-2xl border-8 p-6 shadow-[6px_6px_0_var(--color-komico-black)] transition duration-300 hover:-translate-y-2 hover:-rotate-1 hover:shadow-[12px_14px_0_var(--color-komico-black)] md:p-8",
                  color,
                )}
              >
                <Icon
                  weight="fill"
                  size={72}
                  className="text-komico-yellow transition duration-300 group-hover:scale-125 group-hover:-rotate-12"
                />
                <h3 className="font-header komico-text-shadow-komico-black text-komico-yellow mt-6 text-3xl">
                  {title}
                </h3>
                <p className="text-komico-white mt-4 text-lg">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
