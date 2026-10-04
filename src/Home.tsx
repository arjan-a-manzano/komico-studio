import "./index.css";

import MarqueeImport from "react-fast-marquee";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import NavbarLargeScreen from "./NavbarLargeScreen.tsx";
import NavbarPhone from "./NavbarPhone.tsx";

import Footer from "./Footer.tsx";

import { Link } from "react-router";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

import SlantedTitle from "./SlantedTitle.tsx";
import Magara from "./projects/Magara.tsx";
import Tripie from "./projects/Tripie.tsx";
import Clavel from "./projects/Clavel.tsx";
import Estrange from "./projects/Estrange.tsx";
import Lynq from "./projects/Lynq.tsx";
import Peerkada from "./projects/Peerkada.tsx";
import ToLearn from "./projects/ToLearn.tsx";

import Contact from "./Contact.tsx";

import PricingItem from "./PricingItem.tsx";

/* 
AI: Vite's translation for react-fast-marquee import is broken,
hence this workaround (reaches for "default" function)
*/
const Marquee = (MarqueeImport as any).default || MarqueeImport;

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Home() {
  interface WorkExperienceLogo {
    src: string;
    alt: string;
    className: string;
  }

  const workExperienceLogos: WorkExperienceLogo[] = [
    {
      src: "/assets/Work-Experience_Logos/Logo_JuanHand.webp",
      alt: "JuanHand Logo",
      className:
        "my-2 mr-16 aspect-470/89 h-10 w-full object-scale-down drop-shadow-lg/38",
    },
    {
      src: "/assets/Work-Experience_Logos/Logo_Clavel.webp",
      alt: "Clavel Logo",
      className:
        "my-2 mr-16 aspect-586/141 h-7 w-full object-scale-down drop-shadow-lg/38",
    },
    {
      src: "/assets/Work-Experience_Logos/Logo_Tripie.webp",
      alt: "Tripie Travel and Tours Logo",
      className:
        "my-2 mr-16 aspect-349/275 h-17 w-full object-scale-down drop-shadow-lg/38",
    },
    {
      src: "/assets/Work-Experience_Logos/Logo_Komo-Pairs.webp",
      alt: "Komo Pairs Logo",
      className:
        "my-2 mr-16 aspect-105/13 h-5 w-full object-scale-down drop-shadow-lg/38",
    },
    {
      src: "/assets/Work-Experience_Logos/Logo_Estrange.webp",
      alt: "Estrange Studios Logo",
      className:
        "my-2 mr-16 aspect-459/77 h-10 w-full object-scale-down drop-shadow-lg/38",
    },
    {
      src: "/assets/Work-Experience_Logos/Logo_Hooman.webp",
      alt: "Hooman Design Corporation Logo",
      className:
        "my-2 mr-16 aspect-51/10 h-7 w-full object-scale-down drop-shadow-lg/38",
    },
    {
      src: "/assets/Work-Experience_Logos/Logo_Lynq.webp",
      alt: "Lynq Media Logo",
      className:
        "my-2 mr-16 aspect-275/103 h-10 w-full object-scale-down drop-shadow-lg/38",
    },
    {
      src: "/assets/Work-Experience_Logos/Logo_CIIT.webp",
      alt: "CIIT Senior High School Logo",
      className:
        "my-2 mr-16 aspect-62/15 h-7 w-full object-scale-down drop-shadow-lg/38",
    },
    {
      src: "/assets/Work-Experience_Logos/Logo_Peerkada.webp",
      alt: "Peerkada Logo",
      className:
        "my-2 mr-16 aspect-286/75 h-10 w-full object-scale-down drop-shadow-lg/38",
    },
    {
      src: "/assets/Work-Experience_Logos/Logo_Likha-Tech.webp",
      alt: "Likha Tech Development Logo",
      className:
        "my-2 mr-16 aspect-19/6 h-15 w-full object-scale-down drop-shadow-lg/38",
    },
    {
      src: "/assets/Work-Experience_Logos/Logo_ToLearn.webp",
      alt: "ToLearn Logo",
      className:
        "my-2 mr-16 aspect-557/150 h-10 w-full object-scale-down drop-shadow-lg/38",
    },
    {
      src: "/assets/Work-Experience_Logos/Logo_Mariposa.webp",
      alt: "Prinsesang Mariposa Logo",
      className:
        "my-2 mr-16 aspect-22/25 h-17 w-full object-scale-down drop-shadow-lg/38",
    },
    {
      src: "/assets/Work-Experience_Logos/Logo_Starx.webp",
      alt: "Starx Production Logo",
      className:
        "my-2 mr-16 aspect-square h-20 w-full object-scale-down drop-shadow-lg/38",
    },
  ];

  return (
    <>
      <meta
        name="keywords"
        content="graphic design, branding, web design, marketing, tech, design"
      />
      <meta
        name="description"
        content="Komico Studio crafts standout brand identities, digital experiences, and marketing assets designed to scale your business."
      />

      <NavbarLargeScreen></NavbarLargeScreen>
      <NavbarPhone></NavbarPhone>

      <main>
        {/* 
        HERO BANNER
        */}
        <section className="relative h-fit w-full">
          <div className="bg-komico-blue flex h-full w-full justify-center overflow-clip">
            <div className="relative flex h-full w-full flex-col items-center justify-center overflow-x-clip md:max-h-320 md:min-h-200 xl:h-dvh xl:max-h-270 xl:max-w-[1920px] xl:items-start">
              {/* Desktop background */}
              <img
                src="/assets/Hero/Komico_Hero_BG_Desktop.webp"
                className="absolute z-0 hidden aspect-video h-full w-full object-cover object-[center_left] xl:block"
                loading="eager"
              ></img>

              {/* Phone */}
              <img
                src="/assets/Hero/Komico_Hero_BG_Desktop.webp"
                className="absolute z-0 aspect-video h-full w-full object-cover object-[center_left] md:hidden"
                loading="eager"
              ></img>

              {/* Tablet */}
              <img
                src="/assets/Hero/Komico_Hero_BG_Desktop.webp"
                className="absolute z-0 aspect-video h-full w-full object-cover object-[center_left] md:block xl:hidden"
                loading="eager"
              ></img>

              <div className="grid h-fit w-fit max-w-96 grid-cols-1 grid-rows-[auto_auto] place-items-center px-8 pt-36 sm:px-0 xl:h-full xl:w-full xl:max-w-none xl:grid-cols-2 xl:grid-rows-1 xl:pt-0">
                <div className="flex h-full w-full max-w-lg flex-col items-center xl:col-start-1 xl:items-start xl:justify-center">
                  <h1 className="komico-text-shadow-komico-black text-komico-white font-header text-5xl font-bold sm:text-6xl xl:text-7xl">
                    <span className="inline-block -rotate-4">Creativity</span>
                    <br />
                    <span className="bg-komico-yellow mb-10 px-4 pt-3 pb-1 text-2xl sm:text-3xl xl:text-4xl">
                      with
                    </span>
                    <br />
                    <span className="mt-4 inline-block rotate-1">
                      Character
                    </span>
                  </h1>

                  <div className="bg-komico-white mt-8 h-fit w-full p-4 drop-shadow-[6px_6px_0px_var(--color-komico-black)] xl:w-fit">
                    <p className="text-lg">
                      Crafting standout brand identities, digital experiences,
                      and marketing assets designed to scale your business.
                    </p>
                  </div>

                  <Link
                    to="https://cal.com/komicostudio/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "default", size: "lg" }),
                      "bg-komico-pink font-header border-komico-black hover:border-komico-pink hover:bg-komico-black hover:text-komico-pink text-komico-black mt-16 h-12 w-fit translate-y-0.5 rounded-full border-4 px-6 text-lg drop-shadow-[4px_4px_0px_var(--color-komico-black)] transition duration-250 ease-in-out hover:drop-shadow-[4px_4px_0px_var(--color-komico-pink)]",
                    )}
                  >
                    <span className="translate-y-0.5">Book a Consultation</span>
                  </Link>
                </div>

                <img
                  src="/assets/Komico_Logos/Komico_Icon_Halftone.webp"
                  className="z-0 mt-16 aspect-1661/1590 h-auto w-screen max-w-96 object-scale-down xl:col-start-2 xl:h-[64%] xl:max-w-none xl:translate-y-[clamp(-1.25rem,calc(18dvh-10.25rem),2rem)]"
                  loading="eager"
                ></img>
              </div>

              {/*
              WORK EXPERIENCE
              */}
              <section className="bg-komico-yellow border-komico-black absolute bottom-4 hidden h-fit w-max max-w-[102%] -rotate-1 justify-center border-y-8 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp),url(/assets/Textures/Texture_Slanted-Title.webp)] bg-size-[100%_auto,100%_auto] bg-top bg-no-repeat pt-2 bg-blend-darken xl:flex">
                <div className="flex h-full w-full flex-col">
                  {/* items-center */}
                  {/*
                  Heading text
                  */}
                  <h2 className="font-header text-komico-white komico-text-shadow-komico-black absolute -top-7 translate-x-12 text-center text-4xl">
                    Our satisfied clients
                  </h2>

                  {/*
                  Companies
                  */}
                  <div className="flex h-full max-w-full justify-center">
                    <Marquee speed="200">
                      {workExperienceLogos.map((logo, index) => (
                        <img
                          key={index}
                          className={logo.className}
                          src={logo.src}
                          alt={logo.alt}
                          loading="lazy"
                        />
                      ))}
                    </Marquee>
                  </div>
                </div>
              </section>

              {/* Mobile Work Experience */}
              <section className="bg-komico-yellow border-komico-black relative z-1 flex h-fit w-full justify-center border-t-8 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp),url(/assets/Textures/Texture_Slanted-Title.webp)] bg-size-[100%_auto,100%_auto] bg-top bg-no-repeat bg-blend-darken xl:hidden">
                <div className="flex h-full w-full flex-col items-center py-4 pt-8">
                  {/*
                    Heading text
                    */}
                  <h2 className="font-header text-komico-white komico-text-shadow-komico-black mt-0 mb-4 px-8 text-center text-4xl">
                    Our satisfied clients
                  </h2>

                  {/*
                  Companies
                  */}
                  <div className="flex h-full max-w-full justify-center">
                    <Marquee speed="200">
                      {workExperienceLogos.map((logo, index) => (
                        <img
                          key={index}
                          className={logo.className}
                          src={logo.src}
                          alt={logo.alt}
                          loading="lazy"
                        />
                      ))}
                    </Marquee>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </section>

        {/* 
        INTRO
        */}
        <section className="bg-komico-white border-komico-black prose prose-lg flex h-fit max-w-none justify-center border-y-12 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top p-8 py-16 2xl:p-16">
          <div className="h-full max-w-96 lg:max-w-4xl">
            <h1 className="font-header text-komico-yellow komico-text-shadow-komico-blue text-center 2xl:mt-4">
              Upgrade Your Digital Presence <br /> to Scale Your Business
            </h1>

            <p className="text-center leading-normal">
              We build cohesive brand identities, launch high-converting Meta
              ads, plus develop custom web systems—everything required to help
              your business stand out.
            </p>

            <div className="mt-12 grid h-full w-full gap-8 lg:grid-cols-2">
              <div className="bg-komico-blue border-komico-black h-full w-full rounded-2xl border-8 p-4 drop-shadow-[4px_4px_0px_var(--color-komico-black)]">
                <h2 className="font-header komico-text-shadow-komico-black text-komico-yellow text-4xl">
                  Complete Brand Identity Building
                </h2>
                <p className="text-komico-white leading-normal">
                  From scratch or refining your entire visual branding with
                  bold, strategic design. We craft cohesive identities that make
                  your business stand out and leave a lasting impression.
                </p>
              </div>
              <div className="bg-komico-blue border-komico-black h-full w-full rounded-2xl border-8 p-4 drop-shadow-[4px_4px_0px_var(--color-komico-black)]">
                <h2 className="font-header komico-text-shadow-komico-black text-komico-yellow text-4xl">
                  Social Media & Short-Form Reels
                </h2>
                <p className="text-komico-white leading-normal">
                  Upgrading your digital presence with eye-catching posts and
                  dynamic, fast-paced videos. We handle the content and strategy
                  to engage your audience and build powerful brand awareness.
                </p>
              </div>
              <div className="bg-komico-blue border-komico-black h-full w-full rounded-2xl border-8 p-4 drop-shadow-[4px_4px_0px_var(--color-komico-black)]">
                <h2 className="font-header komico-text-shadow-komico-black text-komico-yellow text-4xl">
                  Targeted Meta Advertising
                </h2>
                <p className="text-komico-white leading-normal">
                  Deploying high-converting ad campaigns across Facebook and
                  Instagram. We leverage data-driven strategies to reach your
                  exact target market and consistently drive new clients to your
                  business.
                </p>
              </div>
              <div className="bg-komico-blue border-komico-black h-full w-full rounded-2xl border-8 p-4 drop-shadow-[4px_4px_0px_var(--color-komico-black)]">
                <h2 className="font-header komico-text-shadow-komico-black text-komico-yellow text-4xl">
                  Custom Web & System Development
                </h2>
                <p className="text-komico-white leading-normal">
                  We create custom websites and the tailored systems needed to
                  run your business seamlessly. We deliver smart tech solutions
                  that provide a flawless user experience and scale with your
                  growth.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-komico-white border-komico-black relative flex h-fit max-w-none justify-center overflow-clip bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top">
          <div className="flex h-full w-full max-w-480 flex-col items-center overflow-clip">
            <div className="h-fit w-full overflow-clip">
              <SlantedTitle>MAGARA</SlantedTitle>
              <Magara />
            </div>

            <div className="h-fit w-full overflow-clip">
              <SlantedTitle flipped longTitle>
                TRIPIE
                <br />
                TRAVEL & TOURS
              </SlantedTitle>
              <Tripie />
            </div>

            <div className="h-fit w-full overflow-clip">
              <SlantedTitle>CLAVEL MEDIA</SlantedTitle>
              <Clavel />
            </div>

            <div className="h-fit w-full overflow-clip">
              <SlantedTitle flipped longTitle>
                ESTRANGE
                <br />
                STUDIOS
              </SlantedTitle>
              <Estrange />
            </div>

            <div className="h-fit w-full overflow-clip">
              <SlantedTitle>LYNQ MEDIA</SlantedTitle>
              <Lynq />
            </div>

            <div className="relative h-fit w-full overflow-clip">
              <SlantedTitle flipped className="absolute">
                PEERKADA
              </SlantedTitle>
              <Peerkada />
            </div>

            <div className="h-fit w-full overflow-clip">
              <SlantedTitle>TOLEARN</SlantedTitle>
              <ToLearn />
            </div>
          </div>
        </section>

        <section className="bg-komico-white prose prose-lg flex h-fit max-w-none flex-col items-center justify-center bg-[url(/assets/Textures/Texture_Content_Black.webp)] bg-size-[100%_auto] bg-top p-8 pt-16 2xl:p-16">
          <div className="h-full max-w-96 lg:max-w-4xl">
            <h1 className="font-header text-komico-blue komico-text-shadow-komico-yellow mt-4 text-center">
              Stop Scrolling & Start Scaling
            </h1>

            <p className="text-komico-white text-center leading-normal">
              We build loud, high-converting digital ecosystems. Scroll-stopping
              visual identities, viral short-form hooks, and ad campaigns
              engineered to dominate your market.
            </p>
          </div>

          <div className="mt-12 mb-24 grid h-full w-full max-w-96 place-items-center gap-8 lg:max-w-6xl lg:grid-cols-[11fr_12fr_11fr]">
            <div className="bg-komico-yellow border-komico-black h-fit w-full scale-95 rounded-2xl border-8 p-4 py-12 lg:scale-100">
              <h3 className="text-komico-white komico-text-shadow-komico-black mt-0 text-3xl">
                Komico Basic
              </h3>
              <h2 className="font-header text-komico-pink mb-12 text-5xl">
                <span className="komico-text-shadow-komico-black">₱19,999</span>
                <br />
                <span className="text-komico-black font-sans text-xl font-semibold">
                  /month
                </span>
              </h2>
              <p className="text-komico-black mb-4 leading-tight">
                For businesses building their core identity
              </p>
              <p className="text-komico-black mb-2 leading-tight font-bold">
                Includes:
              </p>
              <div className="grid w-full grid-cols-[auto_1fr] place-items-center gap-y-2">
                <PricingItem>3 Google Maps RFID touchpoints</PricingItem>
                <PricingItem>12 premium posts per month (3/week)</PricingItem>
                <PricingItem>Bespoke brand identity playbook</PricingItem>
                <PricingItem>Strategic engagement copywriting</PricingItem>
              </div>
            </div>
            <div className="bg-komico-yellow border-komico-black h-full w-full rounded-2xl border-8 p-4 pb-12">
              <div className="bg-komico-pink border-komico-black h-fit w-fit rounded-xl border-4 px-4 py-1 drop-shadow-[2px_2px_0px_var(--color-komico-black)]">
                <p className="text-komico-black mt-0 mb-0 font-bold">
                  Recommended
                </p>
              </div>
              <h3 className="text-komico-white komico-text-shadow-komico-black mt-12 text-3xl">
                Komico Pro
              </h3>
              <h2 className="font-header text-komico-pink mb-8 text-5xl">
                <span className="komico-text-shadow-komico-black">₱34,999</span>
                <br />
                <span className="text-komico-black font-sans text-xl font-semibold">
                  /month
                </span>
              </h2>
              <p className="text-komico-black mb-4 leading-tight">
                For brands ready to scale conversions
              </p>
              <p className="text-komico-black mb-2 leading-tight font-bold">
                Everything in Komico Basic, plus:
              </p>
              <div className="grid w-full grid-cols-[auto_1fr] place-items-center gap-y-2">
                <PricingItem>
                  4-6 algorithm-optimized short-form videos
                </PricingItem>
                <PricingItem>
                  Campaign carousels for complex products
                </PricingItem>
                <PricingItem>Meta Ads management (setup & scaling)</PricingItem>
                <PricingItem>Custom conversion landing page</PricingItem>
                <PricingItem italic>
                  Bonus: 3 months free web hosting
                </PricingItem>
              </div>
            </div>
            <div className="bg-komico-yellow border-komico-black h-fit w-full scale-95 rounded-2xl border-8 p-4 py-12 lg:scale-100">
              <h3 className="text-komico-white komico-text-shadow-komico-black mt-0 text-3xl">
                Komico Elite
              </h3>
              <h2 className="font-header text-komico-pink mb-12 text-5xl">
                <span className="komico-text-shadow-komico-black">₱49,999</span>
                <br />
                <span className="text-komico-black font-sans text-xl font-semibold">
                  /month
                </span>
              </h2>
              <p className="text-komico-black mb-4 leading-tight">
                For brands going for full market dominance
              </p>
              <p className="text-komico-black mb-2 leading-tight font-bold">
                Everything in Komico Pro, plus:
              </p>
              <div className="grid w-full grid-cols-[auto_1fr] place-items-center gap-y-2">
                <PricingItem>20+ premium assets (daily posting)</PricingItem>
                <PricingItem>Meta Ads + Google Search Ads</PricingItem>
                <PricingItem>Creator sourcing & management</PricingItem>
                <PricingItem>Full web architecture & automations</PricingItem>
                <PricingItem italic>
                  Bonus: 3 months free web hosting
                </PricingItem>
              </div>
            </div>
          </div>

          <div className="bg-komico-blue flex h-full w-full max-w-96 flex-col items-center justify-center gap-12 rounded-2xl bg-top p-8 lg:max-w-6xl lg:flex-row lg:gap-6">
            <h3 className="font-header text-komico-yellow komico-text-shadow-komico-black mt-0 mb-0 translate-y-1.5 text-center text-4xl lg:text-left">
              Ready to Build Something Loud?
            </h3>
            <Link
              to="https://cal.com/komicostudio/30min"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "bg-komico-yellow font-header border-komico-black hover:border-komico-yellow hover:bg-komico-black hover:text-komico-yellow h-12 w-fit translate-y-0.5 rounded-full border-4 px-6 text-lg no-underline! drop-shadow-[4px_4px_0px_var(--color-komico-black)] transition duration-250 ease-in-out",
              )}
            >
              <span className="translate-y-0.5">Book Consultation Now! </span>
            </Link>
          </div>
        </section>

        <Contact />
      </main>

      <Footer className="mb-20 md:mb-0" />
    </>
  );
}

export default Home;
