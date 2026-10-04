import { useRef } from "react";

import "../index.css";

import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);

import StreamableEmbed from "@/StreamableEmbed";

import { useMediaQuery } from "react-responsive";
import ProjectDetails from "@/ProjectDetails";

import { useElementSize } from "@/ResizeObserver";

import clsx from "clsx";

function Peerkada() {
  // TODO: rename Magara refs

  const magaraIdeaFirstImageRef = useRef<HTMLImageElement>(null);

  const magaraIdeaLastRowImagesRef = useRef<HTMLDivElement>(null);
  const magaraIdeaTextRef = useRef<HTMLDivElement>(null);

  const [peerkadaContentRef, peerkadaContentSize] =
    useElementSize<HTMLDivElement>();

  const is2xlHeight = useMediaQuery({ query: "(min-height: 864px)" });

  useGSAP(
    () => {
      let mm = gsap.matchMedia();

      mm.add("(min-width: 1536px) and (min-height: 864px)", () => {
        gsap.fromTo(
          magaraIdeaTextRef.current,
          {
            height: () =>
              `${magaraIdeaFirstImageRef.current?.offsetHeight || 0}px`,
          },
          {
            height: "auto",
            ease: "none",
            scrollTrigger: {
              trigger: magaraIdeaLastRowImagesRef.current,
              start: "top 50%",
              end: "100% 50%",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    {
      scope: magaraIdeaTextRef,
      dependencies: [],
    },
  );

  return (
    <>
      <main
        className="bg-komico-white relative flex w-full flex-col items-center"
        style={{ height: `${peerkadaContentSize.height}px` }}
      >
        {/* Project content */}
        <div
          className="bg-komico-white absolute z-0 flex w-full max-w-[1920px] flex-col items-center"
          ref={peerkadaContentRef}
        >
          {/* Full Screen Video */}
          <section className="relative flex h-270 w-full max-w-[1920px] items-center overflow-clip 2xl:h-[calc(100dvh-var(--spacing)*20)]">
            <div className="bg-komico-yellow/25 absolute z-1 h-270 w-screen xl:h-540"></div>

            <div className="bg-komico-white absolute bottom-0 z-2 flex h-fit w-screen max-w-full flex-col-reverse items-center gap-8 p-8 2xl:flex-row 2xl:items-end 2xl:justify-between 2xl:gap-0 2xl:bg-transparent">
              <div className="bg-komico-white prose prose-lg prose-neutral 2xl:border-komico-black h-fit w-full bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[250%_auto] bg-top 2xl:w-100 2xl:border-8 2xl:p-4">
                <p>
                  <strong>Peerkada</strong> is a student-led mental health
                  support club for students in CIIT SHS that promotes mental
                  health awareness, support, and well-being.
                </p>
              </div>
              <ProjectDetails
                projectType="Student Organization & Non-Profit Advocacy"
                servicesProvided="Complete Brand Identity, Strategic Marketing Management, High-Impact Digital Advertisements, Social Media Production, & Web Development"
              />
            </div>

            <StreamableEmbed
              videoId="vcuhrg"
              aspectRatio={9 / 16}
              autoplay={true}
              controls={false}
              loop={true}
              muted={true}
              bgColor="#f0f5ff"
              className="top-[-25dvh]! left-1/2! h-[200vh]! w-[200vw]! -translate-x-1/2! lg:top-[-50dvh]! lg:h-[325dvh]! lg:w-[325dvw]! 2xl:top-[50dvh]! 2xl:left-0! 2xl:h-full! 2xl:w-full! 2xl:translate-x-0!"
              containerClassName="streamable-container-override"
              // -translate-y-185! md:-translate-y-230! lg:-translate-y-275! 2xl:translate-y-125
            />
          </section>

          {/* Commemorations */}
          <section>
            <div className="bg-komico-black grid h-fit w-full gap-x-2 gap-y-4 bg-[url(/assets/Textures/Texture_Content_Black.webp)] bg-size-[100%_auto] bg-top px-8 pt-8 md:grid-cols-2 xl:grid-cols-4 xl:px-16 xl:pt-16 2xl:grid-cols-4 2xl:grid-rows-1 2xl:gap-y-0">
              <PhotoProvider>
                <div className="col-span-1 h-full w-full">
                  <PhotoView src="/assets/Peerkada/Peerkada_SPM_1.jpg">
                    <img
                      src="/assets/Peerkada/Peerkada_SPM_1.webp"
                      className="aspect-square h-full w-full object-cover object-left"
                      loading="lazy"
                      alt="Peerkada's Minimalist poster commemorating World Suicide Prevention Month"
                    ></img>
                  </PhotoView>
                </div>

                <div className="col-span-1 h-full w-full">
                  <PhotoView src="/assets/Peerkada/Peerkada_SPD_1.jpg">
                    <img
                      src="/assets/Peerkada/Peerkada_SPD_1.webp"
                      className="aspect-1579/2048 h-full w-full object-cover"
                      loading="lazy"
                      alt="Peerkada's Minimalist poster commemorating World Suicide Prevention Day"
                    ></img>
                  </PhotoView>
                </div>

                <div className="col-span-1 h-full w-full">
                  <PhotoView src="/assets/Peerkada/Peerkada_MHM.jpg">
                    <img
                      src="/assets/Peerkada/Peerkada_MHM.webp"
                      className="aspect-1170/1519 h-full w-full object-cover"
                      loading="lazy"
                      alt="Peerkada's Minimalist poster commemorating National Mental Health Month"
                    ></img>
                  </PhotoView>
                </div>

                <div className="col-span-1 h-full w-full">
                  <PhotoView src="/assets/Peerkada/Peerkada_MHD.jpg">
                    <img
                      src="/assets/Peerkada/Peerkada_MHD.webp"
                      className="aspect-1170/1519 h-full w-full object-cover"
                      loading="lazy"
                      alt="Peerkada's Minimalist poster commemorating World Mental Health Day"
                    ></img>
                  </PhotoView>
                </div>
              </PhotoProvider>
            </div>

            <div className="bg-komico-black prose prose-lg prose-neutral-inverse flex h-fit w-full max-w-none justify-center bg-[url(/assets/Textures/Texture_Content_Black.webp)] bg-size-[100%_auto] bg-top px-8 py-16 xl:px-16 xl:py-14">
              <p className="text-komico-white 2xl:w-1/2">
                School-led mental health campaigns often struggle to cut through
                daily student distractions and convey sensitive, impactful
                messages with modern visual appeal. To elevate its reach and
                engagement across campus and online platforms,{" "}
                <strong>Komiko Studio</strong> partnered with{" "}
                <strong>Peerkada</strong> to build a vibrant visual identity and
                comprehensive digital marketing framework.
              </p>
            </div>

            {/* Event Poster Images */}
            <div className="bg-komico-black grid h-fit w-full gap-4 bg-[url(/assets/Textures/Texture_Content_Black.webp)] bg-size-[100%_auto] bg-top px-8 pb-8 md:grid-cols-2 xl:px-16 xl:pb-16 2xl:grid-cols-4 2xl:grid-rows-[auto_auto] 2xl:gap-2">
              <PhotoProvider>
                <div className="col-span-1 h-full w-full">
                  <PhotoView src="/assets/Peerkada/Peerkada_Runway_1.JPG">
                    <img
                      src="/assets/Peerkada/Peerkada_Runway_1.webp"
                      className="aspect-square h-full w-full object-cover"
                      loading="lazy"
                      alt="Peerkada and Couture Club's Event Announcement poster for Runway of Inspiration event"
                    ></img>
                  </PhotoView>
                </div>

                <div className="col-span-1 h-full w-full">
                  <PhotoView src="/assets/Peerkada/Peerkada_Booths_1.JPG">
                    <img
                      src="/assets/Peerkada/Peerkada_Booths_1.webp"
                      className="aspect-square h-full w-full object-cover"
                      loading="lazy"
                      alt="Peerkada and Couture Club's Announcement poster for the booths at Runway of Inspiration event"
                    ></img>
                  </PhotoView>
                </div>

                <div className="col-span-1 h-full w-full">
                  <PhotoView src="/assets/Peerkada/Peerkada_Booths_2.jpg">
                    <img
                      src="/assets/Peerkada/Peerkada_Booths_2.webp"
                      className="aspect-square h-full w-full object-cover"
                      loading="lazy"
                      alt="Peerkada and Couture Club's poster for the Refresh and Recharge booth at Runway of Inspiration event"
                    ></img>
                  </PhotoView>
                </div>

                <div className="col-span-1 h-full w-full">
                  <PhotoView src="/assets/Peerkada/Peerkada_Booths_6.JPG">
                    <img
                      src="/assets/Peerkada/Peerkada_Booths_6.webp"
                      className="aspect-square h-full w-full object-cover"
                      loading="lazy"
                      alt="Peerkada and Couture Club's poster for the Style to Shine booth at Runway of Inspiration event"
                    ></img>
                  </PhotoView>
                </div>

                <div className="col-span-1 h-full w-full">
                  <PhotoView src="/assets/Peerkada/Peerkada_MHF_1.jpg">
                    <img
                      src="/assets/Peerkada/Peerkada_MHF_1.webp"
                      className="aspect-195/253 h-full w-full object-cover"
                      loading="lazy"
                      alt="Peerkada's Announcement poster for the Programs and Activities at Mental Health Fair 2025 event"
                    ></img>
                  </PhotoView>
                </div>

                <div className="col-span-1 h-full w-full">
                  <PhotoView src="/assets/Peerkada/Peerkada_MHF_7.jpg">
                    <img
                      src="/assets/Peerkada/Peerkada_MHF_7.webp"
                      className="aspect-195/253 h-full w-full object-cover"
                      loading="lazy"
                      alt="Peerkada's poster for the Parent's Guide to Mental Wellness program at Mental Health Fair 2025 event"
                    ></img>
                  </PhotoView>
                </div>

                <div className="col-span-1 h-full w-full">
                  <PhotoView src="/assets/Peerkada/Peerkada_MHF_5.jpg">
                    <img
                      src="/assets/Peerkada/Peerkada_MHF_5.webp"
                      className="aspect-195/253 h-full w-full object-cover"
                      loading="lazy"
                      alt="Peerkada's poster for the Tree of Hope and Resilience activity at Mental Health Fair 2025 event"
                    ></img>
                  </PhotoView>
                </div>

                <div className="col-span-1 h-full w-full">
                  <PhotoView src="/assets/Peerkada/Peerkada_Booths_SH.jpg">
                    <img
                      src="/assets/Peerkada/Peerkada_Booths_SH.webp"
                      className="aspect-675/844 h-full w-full object-cover"
                      loading="lazy"
                      alt="Peerkada's Announcement poster for the Peerkada booth at Arts and Tech Week Celebration event"
                    ></img>
                  </PhotoView>
                </div>
              </PhotoProvider>
            </div>
          </section>

          <section className="grid h-full w-full grid-cols-1 gap-x-4 gap-y-4 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top p-8 md:grid-cols-2 xl:p-16 2xl:grid-cols-[1fr_1fr_25%] 2xl:grid-rows-[auto_auto] 2xl:gap-x-16">
            {/* Event Details Images */}
            <div className="*:border-komico-black col-span-full grid grid-cols-subgrid gap-4 *:border-8 2xl:col-span-2 2xl:col-start-1 2xl:row-span-2 2xl:grid-rows-subgrid">
              <PhotoProvider>
                <div className="flex h-full w-full 2xl:row-start-1">
                  <PhotoView src="/assets/Peerkada/Peerkada_Runway_2.JPG">
                    <img
                      src="/assets/Peerkada/Peerkada_Runway_2.webp"
                      className="aspect-square h-full w-full object-cover"
                      ref={magaraIdeaFirstImageRef}
                      onLoad={() => ScrollTrigger.refresh()}
                      loading="lazy"
                      alt="Peerkada and Couture Club's poster for the mechanics of Runway of Inspiration event"
                    ></img>
                  </PhotoView>
                </div>

                <div className="flex h-full w-full 2xl:row-start-1">
                  <PhotoView src="/assets/Peerkada/Peerkada_SPM_2.jpg">
                    <img
                      src="/assets/Peerkada/Peerkada_SPM_2.webp"
                      className="aspect-square h-full w-full object-cover"
                      loading="lazy"
                      alt="Peerkada's informational poster for World Suicide Prevention Month"
                    ></img>
                  </PhotoView>
                </div>

                <div className="flex h-full w-full 2xl:row-start-2">
                  <PhotoView src="/assets/Peerkada/Peerkada_SPD_2.jpg">
                    <img
                      src="/assets/Peerkada/Peerkada_SPD_2.webp"
                      className="aspect-1579/2048 h-full w-full object-cover"
                      loading="lazy"
                      alt="Peerkada's informational poster for World Suicide Prevention Day"
                    ></img>
                  </PhotoView>
                </div>

                <div
                  className="flex h-full w-full 2xl:col-start-2 2xl:row-start-2"
                  ref={magaraIdeaLastRowImagesRef}
                >
                  <PhotoView src="/assets/Peerkada/Peerkada_MHF_10.jpg">
                    <img
                      src="/assets/Peerkada/Peerkada_MHF_10.webp"
                      className="aspect-1170/1463 h-full w-full object-cover"
                      loading="lazy"
                      alt="Peerkada's Event poster for the Mental Health Fair 2025 event"
                    ></img>
                  </PhotoView>
                </div>
              </PhotoProvider>
            </div>

            {/* Supporting text */}
            <div className="row-start-1 my-8 flex h-full w-full flex-col items-center md:col-span-full 2xl:col-start-3 2xl:row-span-full 2xl:my-0 2xl:items-start">
              <div
                className={clsx(
                  "flex h-full w-full items-center justify-center",
                  {
                    "3xl:top-[45dvh] 2xl:sticky 2xl:top-[40dvh] 2xl:h-fit 2xl:items-start":
                      is2xlHeight,
                  },
                )}
              >
                <div
                  className="prose prose-lg prose-pink-ink my-8 flex w-full flex-col xl:my-0 2xl:overflow-y-clip"
                  ref={magaraIdeaTextRef}
                >
                  <h1 className="font-header komico-text-shadow-komico-black text-komico-yellow text-6xl tracking-wide 2xl:mt-2">
                    The Result
                  </h1>
                  <p className="mt-0">
                    Komico Studio successfully designed visual materials that
                    strengthened Peerkada's identity, increased student
                    engagement, and effectively communicated the organization's
                    programs and events.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Portfolio Website Section */}
          <section className="bg-komico-black flex h-fit w-full max-w-[1920px] flex-col items-center bg-[url(/assets/Textures/Texture_Content_Black.webp)] bg-size-[100%_auto] bg-top p-8 xl:p-16">
            <h1 className="font-header text-komico-white mt-12.5 mb-13.5 text-6xl">
              Portfolio Website
            </h1>

            <PhotoProvider>
              <div className="grid h-full w-full grid-cols-1 gap-4 md:grid-cols-2 md:grid-rows-[repeat(2,300px)] lg:grid-rows-[repeat(2,450px)] 2xl:grid-rows-[repeat(2,600px)]">
                <PhotoView src="/assets/Peerkada/Peerkada_Website_Home.jpg">
                  <img
                    src="/assets/Peerkada/Peerkada_Website_Home.webp"
                    className="col-span-1 aspect-192/509 h-full w-full object-cover object-top"
                    loading="lazy"
                    alt="Homepage of Peerkada's portfolio website"
                  ></img>
                </PhotoView>

                <PhotoView src="/assets/Peerkada/Peerkada_Website_Advocacy.jpg">
                  <img
                    src="/assets/Peerkada/Peerkada_Website_Advocacy.webp"
                    className="col-span-1 aspect-960/703 h-full w-full object-cover object-top"
                    loading="lazy"
                    alt="Advocacy page of Peerkada's portfolio website"
                  ></img>
                </PhotoView>

                <PhotoView src="/assets/Peerkada/Peerkada_Website_Members.jpg">
                  <img
                    src="/assets/Peerkada/Peerkada_Website_Members.webp"
                    className="col-span-1 aspect-480/811 h-full w-full object-cover object-top"
                    loading="lazy"
                    alt="Members page of Peerkada's portfolio website"
                  ></img>
                </PhotoView>

                <PhotoView src="/assets/Peerkada/Peerkada_Website_Contacts.jpg">
                  <img
                    src="/assets/Peerkada/Peerkada_Website_Contacts.webp"
                    className="col-span-1 aspect-320/241 h-full w-full object-cover object-top"
                    loading="lazy"
                    alt="Contacts page of Peerkada's portfolio website"
                  ></img>
                </PhotoView>
              </div>
            </PhotoProvider>
          </section>
        </div>
      </main>
    </>
  );
}

export default Peerkada;
