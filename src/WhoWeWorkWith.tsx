import { Link } from "react-router";
import {
  StorefrontIcon,
  HandshakeIcon,
  CheckCircleIcon,
  GlobeHemisphereEastIcon,
  ClockIcon,
  VideoCameraIcon,
} from "@phosphor-icons/react";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import Reveal from "./Reveal";

const audiences = [
  {
    eyebrow: "For Brands",
    title: "Consumer & Lifestyle Brands",
    text: "Online stores, food & drink, lifestyle and creative brands that want to look as good as their product and sell more of it.",
    points: [
      "Monthly reels & Meta ads content that drives sales",
      "Brand identity that makes you instantly recognisable",
      "Websites and automations that grow with you",
    ],
    cta: "Grow My Brand",
    Icon: StorefrontIcon,
    color: "bg-komico-pink",
    shadow: "shadow-[8px_8px_0_var(--color-komico-blue)]",
  },
  {
    eyebrow: "For Agencies",
    title: "White-Label Creative Partner",
    text: "Marketing and branding agencies that need extra hands. We deliver under your name, inside your process, for your clients.",
    points: [
      "Branding, social content & reels, delivered white-label",
      "Scale up for busy months without hiring",
      "Your brand on the work, never ours",
    ],
    cta: "Partner With Us",
    Icon: HandshakeIcon,
    color: "bg-komico-yellow",
    shadow: "shadow-[8px_8px_0_var(--color-komico-pink)]",
  },
];

const trust = [
  {
    Icon: GlobeHemisphereEastIcon,
    text: "Ready for clients in Australia, the US and beyond",
  },
  {
    Icon: ClockIcon,
    text: "Same-day hours with AU & NZ, early-morning calls for the US",
  },
  {
    Icon: VideoCameraIcon,
    text: "Fully remote: video calls, email and your team's tools",
  },
];

const buttonBase = cn(
  buttonVariants({ variant: "default", size: "lg" }),
  "font-header border-komico-black bg-komico-black text-komico-white hover:bg-komico-white hover:text-komico-black h-12 w-fit rounded-full border-4 px-6 text-lg transition duration-250 ease-in-out hover:scale-105",
);

function WhoWeWorkWith() {
  return (
    <section
      id="who"
      className="bg-komico-blue flex justify-center bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top px-6 py-20 bg-blend-multiply"
    >
      <div className="w-full max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-header text-komico-white komico-text-shadow-komico-black text-4xl md:text-5xl">
            Who We Work With
          </h2>
          <p className="text-komico-white mt-6 text-lg">
            Two kinds of partners, one standard of work: bold, strategic
            creative that gets results.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {audiences.map(
            ({ eyebrow, title, text, points, cta, Icon, color, shadow }, index) => (
              <Reveal key={title} from="pop" delay={index * 140}>
                <article
                  className={cn(
                    "border-komico-black flex h-full flex-col rounded-2xl border-8 p-6 md:p-8",
                    color,
                    shadow,
                  )}
                >
                  <div className="flex items-center gap-4">
                    <Icon weight="fill" size={56} className="text-komico-black" />
                    <span className="font-header bg-komico-white border-komico-black rounded-full border-4 px-4 pt-1 text-lg">
                      {eyebrow}
                    </span>
                  </div>
                  <h3 className="font-header mt-6 text-3xl">{title}</h3>
                  <p className="mt-4 text-lg">{text}</p>
                  <ul className="mt-6 space-y-3">
                    {points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-lg">
                        <CheckCircleIcon
                          weight="fill"
                          size={28}
                          className="text-komico-black shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <Link to="/#book" className={buttonBase}>
                      <span className="translate-y-0.5">{cta}</span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            ),
          )}
        </div>

        <Reveal className="mt-12">
          <ul className="bg-komico-white border-komico-black grid gap-4 rounded-2xl border-8 p-5 md:grid-cols-3 md:p-6">
            {trust.map(({ Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <Icon weight="fill" size={36} className="text-komico-blue shrink-0" />
                <span className="font-bold">{text}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export default WhoWeWorkWith;
