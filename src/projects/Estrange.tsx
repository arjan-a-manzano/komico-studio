import { useRef, useEffect } from "react";

import "../index.css";

import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import StreamableEmbed from "@/StreamableEmbed";
gsap.registerPlugin(useGSAP, ScrollTrigger);

import ProjectDetails from "@/ProjectDetails";

import { useMediaQuery } from "react-responsive";

import clsx from "clsx";

function Estrange() {
  // TODO: rename Magara refs

  const magaraIdeaFirstImageRef = useRef<HTMLImageElement>(null);
  const magaraIdeaLastRowImagesRef = useRef<HTMLDivElement>(null);
  const magaraIdeaTextRef = useRef<HTMLDivElement>(null);

  const videoRef = useRef<HTMLVideoElement>(null);

  const is2xlHeight = useMediaQuery({ query: "(min-height: 864px)" });

  useGSAP(
    () => {
      let mm = gsap.matchMedia(); // AI: moved inside the hook so React re-renders don't destroy it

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
              // Force ScrollTrigger to call the height function again on resize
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

  useEffect(() => {
    // Force autoplay if the browser policy blocks the autoPlay prop
    videoRef.current?.play().catch((error) => {
      console.log("Browser blocked autoplay:", error);
    });
  }, []);

  return (
    <>
      <main className="bg-komico-white flex h-fit w-full flex-col items-center bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top">
        {/* Project content */}
        <section className="-mt-12 mb-[4.1vh] flex h-fit w-full max-w-[1920px] flex-col items-center p-8 xl:-mt-32 xl:p-16 2xl:-mt-12">
          {/* Front Section */}
          <div className="relative grid h-full w-full max-w-200 grid-cols-1 gap-x-16 gap-y-4 xl:max-w-none xl:grid-cols-[1fr_1fr_1fr_1fr_25%]">
            <ProjectDetails
              projectType="Streetwear Apparel & E-Commerce Brand"
              servicesProvided="Complete Brand Identity, Graphic Design, Marketing Campaigns, High-Impact Advertisements, & Social Media Management"
              className="col-span-full col-start-1 row-start-1 justify-self-center xl:justify-self-start"
            />

            {/* Supporting text */}
            <div className="col-span-1 row-span-1 my-8 flex h-fit w-full flex-col items-start xl:col-start-5 xl:row-start-2 xl:my-0 xl:h-full">
              <div className="prose prose-neutral prose-lg flex h-full w-full flex-col justify-center overflow-clip">
                <p>
                  <strong>Estrange Studios</strong> is a streetwear clothing
                  brand focused on blending contemporary fashion with bold,
                  expressive designs. Built around originality and
                  self-expression, the brand creates high- quality apparel that
                  encourages individuals to embrace their identity and stand out
                  with confidence. From concept development and graphic design
                  to branding, marketing, and product launches, Estrange Studios
                  aims to deliver clothing that combines creativity, quality,
                  and a strong visual identity.
                </p>
              </div>
            </div>

            {/* Images */}
            <div className="border-komico-black flex h-full w-full border-8 xl:col-span-4 xl:col-start-1 xl:row-start-2">
              <StreamableEmbed
                videoId="50lgnd"
                aspectRatio={4 / 3}
                autoplay={true}
                controls={false}
                loop={true}
              />
            </div>
          </div>
        </section>

        {/* Graphic Posters Section */}
        <section className="flex h-fit w-full max-w-[1920px] flex-col items-center bg-black bg-[url(/assets/Textures/Texture_Content_Black.webp)] bg-size-[100%_auto] p-8 xl:p-16">
          <h1 className="font-header text-komico-white mt-12.5 mb-13.5 text-6xl">
            Graphic Posters
          </h1>

          <PhotoProvider>
            <div className="grid h-full w-full grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-[auto_auto_auto]">
              <PhotoView src="/assets/Estrange Studios/Estrange_Beyond-Fear_Collage.png">
                <img
                  src="/assets/Estrange Studios/Estrange_Beyond-Fear_Collage.webp"
                  className="col-span-full row-start-1 aspect-16/5 h-full w-full object-cover 2xl:col-span-2"
                  loading="lazy"
                  alt="Instagram collage poster of Estrange's Beyond Fear Collection"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/Estrange Studios/Estrange_Poster_1.jpg">
                <img
                  src="/assets/Estrange Studios/Estrange_Poster_1.webp"
                  className="col-span-1 row-start-2 aspect-4/3 h-full w-full object-cover xl:col-span-2 2xl:col-span-1"
                  loading="lazy"
                  alt="Minimalist poster featuring front and back designs of Estrange's Beyond Fear full apparel"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/Estrange Studios/Estrange_Poster_2.jpg">
                <img
                  src="/assets/Estrange Studios/Estrange_Poster_2.webp"
                  className="col-span-1 row-start-3 aspect-4/3 h-full w-full object-cover xl:col-span-2 2xl:col-span-1 2xl:row-start-2"
                  loading="lazy"
                  alt="Minimalist poster featuring front designs of Estrange's Beyond Fear full apparel"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/Estrange Studios/Estrange_Beyond-Fear_Poster_1.png">
                <img
                  src="/assets/Estrange Studios/Estrange_Beyond-Fear_Poster_1.webp"
                  className="col-span-1 aspect-4/5 h-full w-full object-cover md:col-start-2 md:row-span-2 md:row-start-2 xl:col-span-2 xl:col-start-3 2xl:col-span-1 2xl:row-start-1"
                  loading="lazy"
                  alt="Promotional poster of Estrange's Beyond Fear collection and store website"
                ></img>
              </PhotoView>
            </div>
          </PhotoProvider>
        </section>

        {/* Reels Section */}
        <section className="bg-komico-white flex h-fit w-full max-w-[1920px] flex-col items-center bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top p-8 xl:p-16">
          <div className="grid h-full w-full gap-x-4 gap-y-4 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-[1fr_1fr_1fr_465px] 2xl:grid-rows-[auto_auto]">
            {/* Reels */}
            <div
              className="border-komico-black bg-komico-black flex h-full w-full border-8 2xl:col-start-1 2xl:row-start-1"
              ref={magaraIdeaFirstImageRef}
              onLoad={() => ScrollTrigger.refresh()}
            >
              <StreamableEmbed
                videoId="937aq7"
                aspectRatio={9 / 16}
                autoplay={false}
                controls={true}
                loop={false}
              />
            </div>

            <div className="border-komico-black flex h-full w-full border-8 2xl:col-start-2 2xl:row-start-1">
              <StreamableEmbed
                videoId="rr5gy5"
                aspectRatio={9 / 16}
                autoplay={false}
                controls={true}
                loop={false}
              />
            </div>

            <div className="border-komico-black flex h-full w-full border-8 2xl:col-start-3 2xl:row-start-1">
              <StreamableEmbed
                videoId="3kktqa"
                aspectRatio={9 / 16}
                autoplay={false}
                controls={true}
                loop={false}
              />
            </div>

            <div className="border-komico-black flex h-full w-full border-8 2xl:col-start-1 2xl:row-start-2">
              <StreamableEmbed
                videoId="1j0ybt"
                aspectRatio={9 / 16}
                autoplay={false}
                controls={true}
                loop={false}
              />
            </div>

            <div
              className="border-komico-black flex h-full w-full border-8 2xl:col-start-2 2xl:row-start-2"
              ref={magaraIdeaLastRowImagesRef}
            >
              <StreamableEmbed
                videoId="un2v5x"
                aspectRatio={9 / 16}
                autoplay={false}
                controls={true}
                loop={false}
              />
            </div>

            {/* Supporting text */}
            <div className="row-start-1 flex h-full w-full flex-col items-center pl-12 md:col-span-full 2xl:col-start-4 2xl:row-span-full 2xl:items-start">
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
                  className="prose prose-lg prose-pink-ink my-8 flex w-full flex-col 2xl:my-0 2xl:overflow-y-clip"
                  ref={magaraIdeaTextRef}
                >
                  <h1 className="font-header komico-text-shadow-komico-black text-komico-yellow text-6xl tracking-wide 2xl:mt-1">
                    The Vision
                  </h1>
                  <p className="mt-0">
                    In the competitive streetwear market, clothing brands need
                    to cut through the digital noise with a strong visual
                    identity and aggressive marketing to build a loyal
                    community. To elevate its footprint,{" "}
                    <strong>Komiko Studio</strong> partnered with{" "}
                    <strong>Estrange Studios</strong> as a key client to build a
                    comprehensive creative and advertising engine, transforming
                    apparel drops into high-engagement cultural moments.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Store Website Section */}
        <section className="bg-komico-black flex h-fit w-full max-w-[1920px] flex-col items-center bg-[url(/assets/Textures/Texture_Content_Black.webp)] bg-size-[100%_auto] bg-top p-8 xl:p-16">
          <h1 className="font-header text-komico-white mt-12.5 mb-13.5 text-6xl">
            Store Website
          </h1>

          <PhotoProvider>
            <div className="grid h-full w-full grid-cols-1 gap-4 2xl:grid-cols-2">
              <PhotoView src="/assets/Estrange Studios/Estrange_Shop_1.png">
                <img
                  src="/assets/Estrange Studios/Estrange_Shop_1.webp"
                  className="col-span-1 aspect-video h-full w-full object-cover"
                  loading="lazy"
                  alt="Homepage of Estrange's store website"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/Estrange Studios/Estrange_Shop_2.png">
                <img
                  src="/assets/Estrange Studios/Estrange_Shop_2.webp"
                  className="col-span-1 aspect-video h-full w-full object-cover"
                  loading="lazy"
                  alt="Product page of Estrange's store website"
                ></img>
              </PhotoView>
            </div>
          </PhotoProvider>
        </section>
      </main>
    </>
  );
}

export default Estrange;
