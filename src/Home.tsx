import { useRef } from "react";

import "./index.css";

import MarqueeImport from "react-fast-marquee";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import NavbarLargeScreen from "./NavbarLargeScreen.tsx";
import NavbarPhone from "./NavbarPhone.tsx";

import Footer from "./Footer.tsx";

// import { cn } from "@/lib/utils";
// import { buttonVariants } from "@/components/ui/button";
// import { PhotoProvider, PhotoView } from "react-photo-view";

// import { Link } from "react-router";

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
        content="graphic design, branding, web design, marketing, tech, portfolio, floyd escuadra, philippines, filipino, adobe, canva, design"
      />
      <meta
        name="description"
        content="I'm Floyd Escuadra, a first-year Business student at the University of Santo Tomas with a passion for creativity, marketing, and technology. With experience in graphic design, branding, website development, and application development, I enjoy building digital experiences that blend creativity with strategy."
      />

      <NavbarLargeScreen></NavbarLargeScreen>
      <NavbarPhone></NavbarPhone>

      <main>
        {/* 
        HERO BANNER
        */}
        <section className="relative h-fit w-full">
          <div className="bg-floyd-blue flex h-fit w-full justify-center overflow-clip">
            {/* before:pointer-events-none before:absolute before:inset-0 before:z-4 before:bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] before:bg-top before:bg-repeat before:mix-blend-multiply */}
            <div className="relative flex h-dvh w-dvw items-end justify-center overflow-x-clip md:max-h-320 md:min-h-200 xl:h-dvh xl:max-h-270 xl:max-w-[1920px] xl:items-start">
              {/* Desktop background */}
              <img
                src="/assets/Hero/Komico_Hero_BG_Desktop.webp"
                className="hidden aspect-16/9 h-full w-full object-cover object-[center_left] xl:block"
                loading="eager"
              ></img>

              {/* Phone */}
              <img
                src="/assets/Floyd_Hero_Phone.webp"
                className="aspect-192/239 h-full w-full object-cover object-top md:hidden"
                loading="eager"
              ></img>

              {/* Tablet */}
              <img
                src="/assets/Floyd_Hero_Tablet.webp"
                className="hidden aspect-square h-full w-full object-cover object-center md:inline xl:hidden"
                loading="eager"
              ></img>

              <div className="absolute grid h-full w-full grid-cols-2 grid-rows-1 place-items-center">
                <div className="col-start-1 flex h-full w-full max-w-lg flex-col justify-center">
                  <h1 className="floyd-text-shadow-floyd-black text-floyd-white font-header text-7xl font-bold">
                    <span className="inline-block -rotate-4">Creativity</span>
                    <br />
                    <span className="bg-floyd-yellow mb-10 px-4 pt-3 pb-1 text-4xl">
                      with
                    </span>
                    <br />
                    <span className="mt-4 inline-block rotate-1">
                      Character
                    </span>
                  </h1>

                  <div className="bg-floyd-white mt-8 h-fit w-fit p-4 drop-shadow-[6px_6px_0px_var(--color-floyd-black)]">
                    <p className="text-lg">
                      Crafting standout brand identities, digital experiences,
                      and marketing assets designed to scale your business.
                    </p>
                  </div>

                  <Link
                    to="/contact"
                    className={cn(
                      buttonVariants({ variant: "default", size: "lg" }),
                      "bg-floyd-pink font-header border-floyd-black hover:border-floyd-pink hover:bg-floyd-black hover:text-floyd-pink text-floyd-black mt-16 h-12 w-fit translate-y-0.5 rounded-full border-4 px-6 text-lg drop-shadow-[4px_4px_0px_var(--color-floyd-black)] transition duration-250 ease-in-out hover:drop-shadow-[4px_4px_0px_var(--color-floyd-pink)]",
                    )}
                  >
                    <span className="translate-y-0.5">Book a Consultation</span>
                  </Link>
                </div>

                <img
                  src="/assets/Komico_Logos/Komico_Icon_Halftone.webp"
                  className="col-start-2 aspect-1661/1590 h-1/2"
                  loading="eager"
                ></img>
              </div>

              {/*
              WORK EXPERIENCE
              */}
              <section className="bg-floyd-yellow border-floyd-black absolute bottom-4 hidden h-fit w-max max-w-[102%] -rotate-1 justify-center border-y-8 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp),url(/assets/Textures/Texture_Slanted-Title.webp)] bg-size-[100%_auto,_100%_auto] bg-top bg-no-repeat pt-2 bg-blend-darken lg:flex">
                <div className="flex h-full w-full flex-col">
                  {/* items-center */}
                  {/*
                  Heading text
                  */}
                  <h2 className="font-header text-floyd-white floyd-text-shadow-floyd-black absolute -top-7 translate-x-12 text-center text-4xl">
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
        <section className="bg-floyd-white border-floyd-black prose prose-lg flex h-fit max-w-none justify-center border-y-12 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top p-16">
          <div className="h-full max-w-4xl">
            <h1 className="font-header text-floyd-yellow floyd-text-shadow-floyd-blue mt-4 text-center">
              Upgrade Your Digital Presence <br /> to Scale Your Business
            </h1>

            <p className="text-center leading-normal">
              We build cohesive brand identities, launch high-converting Meta
              ads, plus develop custom web systems—everything required to help
              your business stand out.
            </p>

            <div className="mt-12 grid h-full w-full grid-cols-2 gap-8">
              <div className="bg-floyd-blue border-floyd-black h-full w-full rounded-2xl border-8 p-4 drop-shadow-[4px_4px_0px_var(--color-floyd-black)]">
                <h2 className="font-header floyd-text-shadow-floyd-black text-floyd-yellow text-4xl">
                  Complete Brand Identity Building
                </h2>
                <p className="text-floyd-white leading-normal">
                  From scratch or refining your entire visual branding with
                  bold, strategic design. We craft cohesive identities that make
                  your business stand out and leave a lasting impression.
                </p>
              </div>
              <div className="bg-floyd-blue border-floyd-black h-full w-full rounded-2xl border-8 p-4 drop-shadow-[4px_4px_0px_var(--color-floyd-black)]">
                <h2 className="font-header floyd-text-shadow-floyd-black text-floyd-yellow text-4xl">
                  Social Media & Short-Form Reels
                </h2>
                <p className="text-floyd-white leading-normal">
                  Upgrading your digital presence with eye-catching posts and
                  dynamic, fast-paced videos. We handle the content and strategy
                  to engage your audience and build powerful brand awareness.
                </p>
              </div>
              <div className="bg-floyd-blue border-floyd-black h-full w-full rounded-2xl border-8 p-4 drop-shadow-[4px_4px_0px_var(--color-floyd-black)]">
                <h2 className="font-header floyd-text-shadow-floyd-black text-floyd-yellow text-4xl">
                  Targeted Meta Advertising
                </h2>
                <p className="text-floyd-white leading-normal">
                  Deploying high-converting ad campaigns across Facebook and
                  Instagram. We leverage data-driven strategies to reach your
                  exact target market and consistently drive new clients to your
                  business.
                </p>
              </div>
              <div className="bg-floyd-blue border-floyd-black h-full w-full rounded-2xl border-8 p-4 drop-shadow-[4px_4px_0px_var(--color-floyd-black)]">
                <h2 className="font-header floyd-text-shadow-floyd-black text-floyd-yellow text-4xl">
                  Custom Web & System Development
                </h2>
                <p className="text-floyd-white leading-normal">
                  We create custom websites and the tailored systems needed to
                  run your business seamlessly. We deliver smart tech solutions
                  that provide a flawless user experience and scale with your
                  growth.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-floyd-white prose prose-lg flex h-fit max-w-none flex-col items-center justify-center bg-[url(/assets/Textures/Texture_Content_Black.webp)] bg-size-[100%_auto] bg-top p-16">
          <div className="h-full max-w-4xl">
            <h1 className="font-header text-floyd-blue floyd-text-shadow-floyd-yellow mt-4 text-center">
              Stop Scrolling & Start Scaling
            </h1>

            <p className="text-floyd-white text-center leading-normal">
              We build loud, high-converting digital ecosystems. Scroll-stopping
              visual identities, viral short-form hooks, and ad campaigns
              engineered to dominate your market.
            </p>
          </div>

          <div className="mt-12 mb-24 grid h-full w-full max-w-6xl grid-cols-[11fr_12fr_11fr] place-items-center gap-8">
            <div className="bg-floyd-yellow border-floyd-black h-full w-full rounded-2xl border-8 p-4">
              <h3 className="text-floyd-white floyd-text-shadow-floyd-black text-3xl">
                Komico Basic
              </h3>
              <h2 className="font-header text-floyd-pink text-5xl">
                <span className="floyd-text-shadow-floyd-black">₱19,999</span>
                <br />
                <span className="text-floyd-black font-sans text-xl font-semibold">
                  /month
                </span>
              </h2>
              <p className="text-floyd-black leading-normal">
                From scratch or refining your entire visual branding with bold,
                strategic design. We craft cohesive identities that make your
                business stand out and leave a lasting impression.
              </p>
            </div>
            <div className="bg-floyd-yellow border-floyd-black h-[110%] w-full rounded-2xl border-8 p-4">
              <div className="bg-floyd-pink border-floyd-black h-fit w-fit rounded-xl border-4 px-4 py-1 drop-shadow-[2px_2px_0px_var(--color-floyd-black)]">
                <p className="text-floyd-black mt-0 mb-0 font-bold">
                  Recommended
                </p>
              </div>
              <h3 className="text-floyd-white floyd-text-shadow-floyd-black text-3xl">
                Komico Pro
              </h3>
              <h2 className="font-header text-floyd-pink text-5xl">
                <span className="floyd-text-shadow-floyd-black">₱34,999</span>
                <br />
                <span className="text-floyd-black font-sans text-xl font-semibold">
                  /month
                </span>
              </h2>
              <p className="text-floyd-black leading-normal">
                From scratch or refining your entire visual branding with bold,
                strategic design. We craft cohesive identities that make your
                business stand out and leave a lasting impression.
              </p>
            </div>
            <div className="bg-floyd-yellow border-floyd-black h-full w-full rounded-2xl border-8 p-4">
              <h3 className="text-floyd-white floyd-text-shadow-floyd-black text-3xl">
                Komico Elite
              </h3>
              <h2 className="font-header text-floyd-pink text-5xl">
                <span className="floyd-text-shadow-floyd-black">₱49,999</span>
                <br />
                <span className="text-floyd-black font-sans text-xl font-semibold">
                  /month
                </span>
              </h2>
              <p className="text-floyd-black leading-normal">
                From scratch or refining your entire visual branding with bold,
                strategic design. We craft cohesive identities that make your
                business stand out and leave a lasting impression.
              </p>
            </div>
          </div>

          <div className="bg-floyd-blue flex h-full w-full max-w-6xl flex-row items-center justify-center gap-6 rounded-2xl bg-top p-8">
            {/* bg-[url(/assets/Textures/Texture_Content_Purple.webp)] bg-size-[100%_auto] */}
            <h3 className="font-header text-floyd-yellow floyd-text-shadow-floyd-black mt-0 mb-0 translate-y-1.5 text-center text-4xl lg:text-left">
              Ready to Build Something Loud?
            </h3>
            <Link
              to="/"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "bg-floyd-yellow font-header border-floyd-black hover:border-floyd-yellow hover:bg-floyd-black hover:text-floyd-yellow h-12 w-fit translate-y-0.5 rounded-full border-4 px-6 text-lg no-underline! drop-shadow-[4px_4px_0px_var(--color-floyd-black)] transition duration-250 ease-in-out",
              )}
            >
              <span className="translate-y-0.5">Book Consultation Now! </span>
            </Link>
          </div>
        </section>

        <section className="bg-floyd-white border-floyd-black relative flex h-fit max-w-none justify-center overflow-clip border-y-12 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top">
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
      </main>

      <Footer className="mb-20 md:mb-0" />
    </>
  );
}

export default Home;
