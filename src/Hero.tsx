import { useRef } from "react";
import { Link } from "react-router";
import MarqueeImport from "react-fast-marquee";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import Bunny from "./Bunny";

/*
AI: Vite's translation for react-fast-marquee import is broken,
hence this workaround (reaches for "default" function)
*/
const Marquee = (MarqueeImport as any).default || MarqueeImport;

gsap.registerPlugin(useGSAP);

const logo = (file: string, alt: string, className: string) => ({
  src: `/assets/Work-Experience_Logos/Logo_${file}.webp`,
  alt: `${alt} Logo`,
  className: cn("my-2 mr-16 w-full object-scale-down drop-shadow-lg/38", className),
});

const clientLogos = [
  logo("JuanHand", "JuanHand", "aspect-470/89 h-10"),
  logo("Clavel", "Clavel", "aspect-586/141 h-7"),
  logo("Tripie", "Tripie Travel and Tours", "aspect-349/275 h-17"),
  logo("Komo-Pairs", "Komo Pairs", "aspect-105/13 h-5"),
  logo("Estrange", "Estrange Studios", "aspect-459/77 h-10"),
  logo("Hooman", "Hooman Design Corporation", "aspect-51/10 h-7"),
  logo("Lynq", "Lynq Media", "aspect-275/103 h-10"),
  logo("CIIT", "CIIT Senior High School", "aspect-62/15 h-7"),
  logo("Peerkada", "Peerkada", "aspect-286/75 h-10"),
  logo("Likha-Tech", "Likha Tech Development", "aspect-19/6 h-15"),
  logo("ToLearn", "ToLearn", "aspect-557/150 h-10"),
  logo("Mariposa", "Prinsesang Mariposa", "aspect-22/25 h-17"),
  logo("Starx", "Starx Production", "aspect-square h-20"),
];

const buttonBase = cn(
  buttonVariants({ variant: "default", size: "lg" }),
  "font-header border-komico-black h-12 w-fit rounded-full border-4 px-6 text-lg drop-shadow-[4px_4px_0px_var(--color-komico-black)] transition duration-250 ease-in-out hover:scale-105",
);

function ClientMarquee() {
  return (
    <Marquee speed={200}>
      {clientLogos.map((item) => (
        <img key={item.src} {...item} loading="lazy" />
      ))}
    </Marquee>
  );
}

function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "back.out(1.8)", duration: 0.7 } })
          .from(".hero-word", {
            y: 80,
            scale: 0.4,
            rotation: -12,
            autoAlpha: 0,
            stagger: 0.15,
          })
          .from(".hero-item", { y: 40, autoAlpha: 0, stagger: 0.12 }, "-=0.35")
          .from(
            ".hero-mascot",
            { yPercent: 60, autoAlpha: 0, duration: 1 },
            0.2,
          );
      });
    },
    { scope: heroRef },
  );

  return (
    <section ref={heroRef} className="relative h-fit w-full">
      <div className="bg-komico-blue flex h-full w-full justify-center overflow-clip">
        <div className="relative flex h-full w-full flex-col items-center justify-center overflow-x-clip md:max-h-320 md:min-h-200 xl:h-dvh xl:max-h-270 xl:max-w-[1920px] xl:items-start">
          <img
            src="/assets/Hero/Komico_Hero_BG_Desktop.webp"
            alt=""
            className="absolute z-0 aspect-video h-full w-full object-cover object-[center_left]"
            loading="eager"
          />

          <div className="relative grid h-fit w-fit max-w-96 grid-cols-1 grid-rows-[auto_auto] place-items-center px-8 pt-36 sm:px-0 xl:h-full xl:w-full xl:max-w-none xl:grid-cols-2 xl:grid-rows-1 xl:pt-0">
            <div className="flex h-full w-full max-w-lg flex-col items-center xl:col-start-1 xl:items-start xl:justify-center">
              <h1 className="komico-text-shadow-komico-black text-komico-white font-header text-5xl font-bold sm:text-6xl xl:text-7xl">
                <span className="hero-word inline-block">
                  <span className="inline-block -rotate-4">Creativity</span>
                </span>
                <br />
                <span className="hero-word inline-block">
                  <span className="bg-komico-yellow mb-10 px-4 pt-3 pb-1 text-2xl sm:text-3xl xl:text-4xl">
                    with
                  </span>
                </span>
                <br />
                <span className="hero-word inline-block">
                  <span className="mt-4 inline-block rotate-1">Character</span>
                </span>
              </h1>

              <div className="hero-item mt-8 w-full xl:w-fit">
                <div className="bg-komico-white p-4 drop-shadow-[6px_6px_0px_var(--color-komico-black)]">
                  <p className="text-lg">
                    A Philippine creative studio for brands and agencies in
                    Australia, the US and beyond. Brand identities, scroll-stopping
                    reels, Meta ads and websites, built to scale your business.
                  </p>
                </div>
              </div>

              <div className="hero-item mt-12 flex flex-wrap justify-center gap-5 xl:justify-start">
                <Link
                  to="/#book"
                  className={cn(
                    buttonBase,
                    "bg-komico-pink text-komico-black hover:bg-komico-black hover:text-komico-pink",
                  )}
                >
                  <span className="translate-y-0.5">Book a Meeting</span>
                </Link>
                <Link
                  to="/#work"
                  className={cn(
                    buttonBase,
                    "bg-komico-yellow text-komico-black hover:bg-komico-black hover:text-komico-yellow",
                  )}
                >
                  <span className="translate-y-0.5">See Our Work</span>
                </Link>
              </div>
            </div>

            <div className="hero-mascot pointer-events-none z-0 mt-16 w-screen max-w-96 xl:col-start-2 xl:flex xl:h-[64%] xl:w-full xl:max-w-none xl:translate-y-[clamp(-1.25rem,calc(18dvh-10.25rem),2rem)] xl:justify-center">
              <Bunny className="aspect-1661/1590 h-auto w-full xl:h-full" />
            </div>
          </div>

          {/* Desktop client strip */}
          <div className="bg-komico-yellow border-komico-black absolute bottom-4 hidden h-fit w-max max-w-[102%] -rotate-1 justify-center border-y-8 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp),url(/assets/Textures/Texture_Slanted-Title.webp)] bg-size-[100%_auto,100%_auto] bg-top bg-no-repeat pt-2 bg-blend-darken xl:flex">
            <div className="flex h-full w-full flex-col">
              <h2 className="font-header text-komico-white komico-text-shadow-komico-black absolute -top-7 translate-x-12 text-center text-4xl">
                Our satisfied clients
              </h2>
              <div className="flex h-full max-w-full justify-center">
                <ClientMarquee />
              </div>
            </div>
          </div>

          {/* Phone and tablet client strip */}
          <div className="bg-komico-yellow border-komico-black relative z-1 flex h-fit w-full justify-center border-t-8 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp),url(/assets/Textures/Texture_Slanted-Title.webp)] bg-size-[100%_auto,100%_auto] bg-top bg-no-repeat bg-blend-darken xl:hidden">
            <div className="flex h-full w-full flex-col items-center py-4 pt-8">
              <h2 className="font-header text-komico-white komico-text-shadow-komico-black mb-4 px-8 text-center text-4xl">
                Our satisfied clients
              </h2>
              <div className="flex h-full max-w-full justify-center">
                <ClientMarquee />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
