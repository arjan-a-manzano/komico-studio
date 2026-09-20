import { useRef } from "react";

import "./index.css";

import MarqueeImport from "react-fast-marquee";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import NavbarLargeScreen from "./NavbarLargeScreen.tsx";
import Footer from "./Footer.tsx";

import { cn } from "@/lib/utils"; // Common location in Shadcn UI
import { buttonVariants } from "@/components/ui/button";
import { PhotoProvider, PhotoView } from "react-photo-view";

import { Link } from "react-router";
import NavbarPhone from "./NavbarPhone.tsx";
import CTA from "./CTA.tsx";

import Tilt from "react-parallax-tilt";

/* 
AI: Vite's translation for react-fast-marquee import is broken,
hence this workaround (reaches for "default" function)
*/
const Marquee = (MarqueeImport as any).default || MarqueeImport;

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Home() {
  // AI: reference React DOM elements using Refs and GSAP hook instead of strings
  const featuredSectionRef = useRef<HTMLDivElement>(null);
  const featuredWorksContainer = useRef<HTMLDivElement>(null);

  interface FeaturedWorkItem {
    src: string;
    alt: string;
  }

  const featuredWorkImages: FeaturedWorkItem[] = [
    {
      src: "/assets/Magara/Magara_Products_1.webp",
      alt: "Magara Products",
    },
    {
      src: "/assets/Tripie/Tripie_BTS_1.webp",
      alt: "Tripie BTS Package Poster",
    },
    {
      src: "/assets/Estrange Studios/Estrange_Poster_2.webp",
      alt: "Estrange Studios Beyond Fear Collection Poster",
    },
    {
      src: "/assets/Peerkada/Peerkada_MHD.webp",
      alt: "Peerkada Mental Health Day Poster",
    },
    {
      src: "/assets/ToLearn/Branding/ToLearn_Bible_5.webp",
      alt: "ToLearn Brand Bible Color Palette",
    },
  ];

  useGSAP(
    () => {
      let mm = gsap.matchMedia();
      let featuredWorks = gsap.utils.toArray(".home-featured-project");

      mm.add("(min-width: 1536px)", () => {
        gsap.to(featuredWorks, {
          xPercent: -130 * (featuredWorks.length - 1),
          ease: "none",
          scrollTrigger: {
            trigger: featuredSectionRef.current,
            pin: true,
            scrub: 1,
            end: () => "+=" + (featuredSectionRef.current?.offsetWidth || 0),
          },
        });
      });

      mm.add("(min-width: 1536px)", () => {
        gsap.to(featuredWorksContainer.current, {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: featuredSectionRef.current,
            scrub: 1,
            start: "bottom 75%",
            end: "bottom 75%",
          },
        });
      });
    },
    {
      dependencies: [],
    },
  );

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

      <NavbarLargeScreen />
      <NavbarPhone />

      <main>
        {/* 
        HERO BANNER
        */}
        <section className="relative h-fit w-full">
          <div className="bg-floyd-blue flex h-fit w-full justify-center overflow-clip before:pointer-events-none before:absolute before:inset-0 before:z-4 before:bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] before:bg-top before:bg-repeat before:mix-blend-multiply">
            <div className="relative flex h-dvh w-dvw items-end justify-center md:max-h-320 md:min-h-200 xl:h-dvh xl:max-h-270 xl:max-w-[1920px] xl:items-start">
              {/* Desktop background */}
              <img
                src="/assets/Floyd_Hero_Desktop.webp"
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

              {/* Logo and Title for Tablet and Mobile */}
              <div className="absolute top-0 right-0 hidden h-auto w-[26%] translate-x-[clamp(-300px,-20dvw,-175px)] translate-y-[clamp(125px,20dvh,325px)] flex-col items-center md:flex xl:top-auto xl:right-auto xl:bottom-0 xl:left-0 xl:w-[28%] xl:translate-x-[min(5dvw,80px)] xl:translate-y-[clamp(-125px,-10dvh,-75px)]">
                {/* -300px -23dvw -200px */}
                <Tilt tiltReverse={true} trackOnWindow={true}>
                  <img
                    src="/assets/Floyd_Hero_Logo.png"
                    className="aspect-758/407 h-auto w-full"
                    loading="eager"
                  ></img>
                  <div className="hidden h-9 w-full xl:block"></div>
                </Tilt>
              </div>

              {/* Sticky scroll Title on Mobile */}
              {/* <div className="absolute left-1/2 h-full w-full -translate-x-1/2 md:hidden">
                <p className="text-floyd-yellow sticky top-24 text-center text-2xl leading-none font-extrabold">
                  Graphic
                  <br />
                  Designer
                </p>
              </div> */}

              <div className="absolute top-0 z-3 flex h-32 w-full items-end pb-2 before:absolute before:inset-0 before:-z-10 before:rotate-180 before:bg-[url(/assets/Textures/Texture_Ticker.webp)] md:top-auto md:bottom-0 md:h-8 md:pb-0 md:before:rotate-0">
                <Marquee autoFill={true}>
                  <p className="mx-8 font-bold">Graphic Design</p>
                  <p className="mx-8 font-bold">Marketing</p>
                  <p className="mx-8 font-bold">Video Editing</p>
                  <p className="mx-8 font-bold">Web Design</p>
                </Marquee>
              </div>
            </div>
          </div>
        </section>

        {/* 
        INTRO
        */}
        <section className="bg-floyd-white-bright border-floyd-black flex h-fit justify-center border-y-12 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top">
          {/* 
          Grid 
          */}
          <div className="grid h-full max-w-[1920px] grid-cols-1 grid-rows-[auto_auto] overflow-y-clip xl:h-240 xl:grid-cols-2 xl:grid-rows-1">
            {/* 
            Floyd Photo 
            */}
            <div className="relative col-span-1 row-start-2 flex h-full w-full items-end justify-end overflow-x-clip pt-16 xl:col-start-1 xl:row-start-1 xl:overflow-x-visible xl:overflow-y-clip xl:pt-0">
              <img
                className="3xl:translate-x-0 relative z-1 aspect-1289/1296 h-full max-h-120 w-full object-contain xl:h-[95%] xl:max-h-none xl:w-max xl:max-w-none xl:translate-x-16 2xl:h-[105%] 2xl:translate-x-8"
                src="/assets/Floyd_About-Me_Shot.webp"
                loading="lazy"
                alt="Photo of Floyd Escuadra with Ben Day dots effect"
              ></img>
            </div>

            {/* 
            Floyd About 
            */}
            <div className="prose prose-lg prose-blue-ink-pure col-span-1 row-start-1 grid h-full max-w-none grid-cols-1 grid-rows-[auto_auto_auto] p-8 md:row-start-1 lg:p-16 xl:grid-rows-[2fr_3fr_1fr]">
              {/* 
              Greeting 
              */}
              <div className="flex h-full items-end">
                <h1 className="font-header text-floyd-yellow floyd-text-shadow-floyd-blue mt-16 mb-0 text-6xl">
                  Kamusta!
                </h1>
              </div>

              {/* 
              Intro body 
              */}
              <div className="h-full w-full md:overflow-auto">
                <p className="text-floyd-blue mb-0 h-fit w-fit md:h-fit">
                  I'm{" "}
                  <span className="font-header text-xl">Floyd Escuadra</span>, a
                  first-year Business student at the University of Santo Tomas
                  with a passion for creativity, marketing, and technology. With
                  experience in graphic design, branding, website development,
                  and application development, I enjoy building digital
                  experiences that blend creativity with strategy. I have worked
                  on brand identity projects, marketing campaigns, social media
                  content, websites, and applications while exploring AI tools
                  to enhance creative workflows. I am always eager to learn,
                  collaborate, and take on new challenges, with the goal of
                  creating solutions that are both functional and impactful.
                </p>
              </div>

              {/* 
              Details grid 
              */}
              <div className="col-span-1 grid h-full grid-cols-1 grid-rows-[auto_auto] items-end pt-8 lg:grid-cols-2 lg:grid-rows-1">
                {/* 
                "Based on" detail 
                */}
                <div className="col-span-1 flex flex-col">
                  <h5 className="leading-12">
                    <strong>Based on</strong>
                  </h5>
                  <h3 className="font-header text-floyd-pink floyd-text-shadow-floyd-black mt-0 mb-0 text-4xl">
                    Valenzeula City, Philippines
                  </h3>
                </div>

                {/*
                Tools detail
                */}
                <div className="col-span-1 flex flex-col pt-2 lg:items-end">
                  <p className="leading-0 font-bold">Tools</p>
                  <div className="*:[&:not(.figma)]:floyd-drop-shadow-floyd-black flex h-9 flex-row gap-2 *:m-0">
                    <img
                      className="aspect-square h-full"
                      src="/assets/photoshop.png"
                      loading="lazy"
                    ></img>

                    <img
                      className="aspect-square h-full"
                      src="/assets/illustrator.png"
                      loading="lazy"
                    ></img>

                    <img
                      className="aspect-square h-full"
                      src="/assets/canva.png"
                      loading="lazy"
                    ></img>

                    <img
                      className="aspect-square h-full"
                      src="/assets/premiere.png"
                      loading="lazy"
                    ></img>

                    <img
                      className="figma aspect-square h-full object-contain drop-shadow-[calc(1em/8)_calc(1em/8)_var(--color-floyd-black)]"
                      src="/assets/figma.png"
                      loading="lazy"
                    ></img>

                    <img
                      className="aspect-square h-full"
                      src="/assets/framer.png"
                      loading="lazy"
                    ></img>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/*
        WORK EXPERIENCE
        */}
        <section className="bg-floyd-yellow flex h-fit justify-center bg-[url(/assets/Textures/Texture_Content_White-Blue.webp),url(/assets/Textures/Texture_Slanted-Title.webp)] bg-size-[100%_auto,_100%_auto] bg-top bg-no-repeat bg-blend-darken">
          <div className="flex h-full w-full flex-col items-center py-16">
            {/*
            Heading text
            */}
            <h2 className="font-header text-floyd-white floyd-text-shadow-floyd-black mt-0 mb-12 text-center text-5xl">
              I have worked with...
            </h2>

            {/*
            Companies
            */}
            <div className="flex h-full max-w-full justify-center">
              <Marquee speed="200">
                <img
                  className="my-2 mr-24 aspect-470/89 h-15 w-full object-scale-down drop-shadow-lg/38"
                  src="/assets/Work-Experience_Logos/Logo_JuanHand.webp"
                  alt="JuanHand Logo"
                  loading="lazy"
                ></img>

                <img
                  className="my-2 mr-24 aspect-586/141 h-12 w-full object-scale-down drop-shadow-lg/38"
                  src="/assets/Work-Experience_Logos/Logo_Clavel.webp"
                  alt="Clavel Logo"
                  loading="lazy"
                ></img>

                <img
                  className="my-2 mr-24 aspect-349/275 h-22 w-full object-scale-down drop-shadow-lg/38"
                  src="/assets/Work-Experience_Logos/Logo_Tripie.webp"
                  alt="Tripie Travel and Tours Logo"
                  loading="lazy"
                ></img>

                <img
                  className="my-2 mr-24 aspect-105/13 h-10 w-full object-scale-down drop-shadow-lg/38"
                  src="/assets/Work-Experience_Logos/Logo_Komo-Pairs.webp"
                  alt="Komo Pairs Logo"
                  loading="lazy"
                ></img>

                <img
                  className="my-2 mr-24 aspect-459/77 h-15 w-full object-scale-down drop-shadow-lg/38"
                  src="/assets/Work-Experience_Logos/Logo_Estrange.webp"
                  alt="Estrange Studios Logo"
                  loading="lazy"
                ></img>

                <img
                  className="my-2 mr-24 aspect-51/10 h-12 w-full object-scale-down drop-shadow-lg/38"
                  src="/assets/Work-Experience_Logos/Logo_Hooman.webp"
                  alt="Hooman Design Corporation Logo"
                  loading="lazy"
                ></img>

                <img
                  className="my-2 mr-24 aspect-275/103 h-15 w-full object-scale-down drop-shadow-lg/38"
                  src="/assets/Work-Experience_Logos/Logo_Lynq.webp"
                  alt="Lynq Media Logo"
                  loading="lazy"
                ></img>

                <img
                  className="my-2 mr-24 aspect-62/15 h-12 w-full object-scale-down drop-shadow-lg/38"
                  src="/assets/Work-Experience_Logos/Logo_CIIT.webp"
                  alt="CIIT Senior High School Logo"
                  loading="lazy"
                ></img>

                <img
                  className="my-2 mr-24 aspect-286/75 h-15 w-full object-scale-down drop-shadow-lg/38"
                  src="/assets/Work-Experience_Logos/Logo_Peerkada.webp"
                  alt="Peerkada Logo"
                  loading="lazy"
                ></img>

                <img
                  className="my-2 mr-24 aspect-19/6 h-20 w-full object-scale-down drop-shadow-lg/38"
                  src="/assets/Work-Experience_Logos/Logo_Likha-Tech.webp"
                  alt="Likha Tech Development Logo"
                  loading="lazy"
                ></img>

                <img
                  className="my-2 mr-24 aspect-557/150 h-15 w-full object-scale-down drop-shadow-lg/38"
                  src="/assets/Work-Experience_Logos/Logo_ToLearn.webp"
                  alt="ToLearn Logo"
                  loading="lazy"
                ></img>

                <img
                  className="my-2 mr-24 aspect-22/25 h-22 w-full object-scale-down drop-shadow-lg/38"
                  src="/assets/Work-Experience_Logos/Logo_Mariposa.webp"
                  alt="Prinsesang Mariposa Logo"
                  loading="lazy"
                ></img>

                <img
                  className="my-2 mr-24 aspect-square h-25 w-full object-scale-down drop-shadow-lg/38"
                  src="/assets/Work-Experience_Logos/Logo_Starx.webp"
                  alt="Starx Production Logo"
                  loading="lazy"
                ></img>
              </Marquee>
            </div>
          </div>
        </section>

        {/*
        FEATURED WORKS
        */}
        <section
          className="featured-projects-section bg-floyd-black flex h-fit justify-center overflow-x-clip bg-[url(/assets/Textures/Texture_Content_Black.webp)] bg-size-[100%_auto] bg-top 2xl:h-dvh"
          ref={featuredSectionRef}
        >
          <div
            className="grid h-full w-full grid-cols-1 grid-rows-[auto_auto] content-start p-8 pt-16 lg:p-16 2xl:grid-cols-6 2xl:content-normal"
            ref={featuredWorksContainer}
          >
            <div className="col-span-1 row-span-1 mb-16 flex h-fit w-full flex-col xl:flex-row xl:justify-between 2xl:col-span-2 2xl:row-span-2 2xl:mb-0 2xl:h-full 2xl:flex-col">
              <h2 className="font-header text-floyd-blue floyd-text-shadow-floyd-yellow mb-8 text-7xl">
                FEATURED WORKS
              </h2>

              <Link
                to="/projects"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "bg-floyd-yellow hover:bg-floyd-blue font-header text-floyd-blue hover:text-floyd-yellow border-floyd-blue hover:border-floyd-yellow h-12 w-40 rounded-full border-4 text-lg xl:translate-y-2 2xl:translate-y-0",
                )}
              >
                <span className="translate-y-0.5">View all</span>
              </Link>
            </div>

            <div className="featured-projects col-span-1 row-span-1 grid h-full w-fit auto-rows-max grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 2xl:col-span-4 2xl:row-span-2 2xl:flex 2xl:flex-row 2xl:overflow-x-hidden">
              <PhotoProvider>
                {featuredWorkImages.map(
                  (image: FeaturedWorkItem, key: number) => (
                    <PhotoView src={image.src} key={key}>
                      <img
                        className="home-featured-project aspect-4/5 h-full w-auto object-cover"
                        src={image.src}
                        alt={image.alt}
                      />
                    </PhotoView>
                  ),
                )}
              </PhotoProvider>
            </div>
          </div>
        </section>

        {/* CTAs */}
        <CTA />
      </main>

      <Footer className="mb-20 md:mb-0" />
    </>
  );
}

export default Home;
