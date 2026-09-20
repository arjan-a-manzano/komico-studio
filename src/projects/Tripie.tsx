import { useRef, useEffect } from "react";

import "../index.css";

import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SlantedTitle from "@/SlantedTitle";
gsap.registerPlugin(useGSAP, ScrollTrigger);

import StreamableEmbed from "@/StreamableEmbed";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { useMediaQuery } from "react-responsive";

import ProjectDetails from "@/ProjectDetails";

import clsx from "clsx";

function Tripie() {
  // TODO: rename Magara refs

  interface tripieImages {
    link: string;
    aspectRatio?: string;
  }

  interface tripieCarouselImages {
    BTSLinks: tripieImages[];
    SpainLinks: tripieImages[];
    JapanLinks: tripieImages[];
    ChinaLinks: tripieImages[];
    KenyaLinks: tripieImages[];
    ChangsaLinks: tripieImages[];
  }

  const magaraMainBannerRef = useRef<HTMLImageElement>(null);

  const magaraFrontLastRowImagesRef = useRef<HTMLImageElement>(null);
  const magaraFrontTextRef = useRef<HTMLDivElement>(null);

  const magaraIdeaFirstImageRef = useRef<HTMLImageElement>(null);

  const magaraIdeaLastRowImagesRef = useRef<HTMLDivElement>(null);
  const magaraIdeaTextRef = useRef<HTMLDivElement>(null);

  const videoRef = useRef<HTMLVideoElement>(null);

  const carouselPostImages: tripieCarouselImages = {
    BTSLinks: [
      { link: "Tripie_BTS_1.webp" },
      { link: "Tripie_BTS_2.webp" },
      { link: "Tripie_BTS_3.webp" },
    ],
    SpainLinks: [
      { link: "Tripie_Spain_1.webp" },
      { link: "Tripie_Spain_2.webp" },
      { link: "Tripie_Spain_3.webp" },
      { link: "Tripie_Spain_4.webp" },
    ],
    JapanLinks: [
      { link: "Tripie_Japan_1.webp" },
      { link: "Tripie_Japan_2.webp" },
      { link: "Tripie_Japan_3.webp" },
    ],
    ChinaLinks: [
      { link: "Tripie_China_1.webp" },
      { link: "Tripie_China_2.webp" },
      { link: "Tripie_China_3.webp" },
      { link: "Tripie_China_4.webp" },
    ],
    KenyaLinks: [
      { link: "Tripie_Kenya_1.webp" },
      { link: "Tripie_Kenya_2.webp" },
      { link: "Tripie_Kenya_3.webp" },
      { link: "Tripie_Kenya_4.webp" },
    ],
    ChangsaLinks: [
      { link: "Tripie_Changsa_1.webp" },
      { link: "Tripie_Changsa_2.webp" },
      { link: "Tripie_Changsa_3.webp" },
      { link: "Tripie_Changsa_4.webp" },
    ],
  };

  const iterableCarouselPostImages = Object.entries(carouselPostImages);

  const is2xlHeight = useMediaQuery({ query: "(min-height: 864px)" });

  useGSAP(
    () => {
      let mm = gsap.matchMedia(); // AI: moved inside the hook so React re-renders don't destroy it

      mm.add("(min-width: 1536px) and (min-height: 864px)", () => {
        gsap.fromTo(
          magaraFrontTextRef.current,
          {
            // GSAP reads the DOM directly when the animation initializes or refreshes.
            // No React state delays, no stale closures.
            height: () => `${magaraMainBannerRef.current?.offsetHeight || 0}px`,
          },
          {
            height: "auto",
            ease: "none",
            scrollTrigger: {
              trigger: magaraFrontLastRowImagesRef.current,
              start: "50% bottom",
              end: "bottom bottom",
              scrub: 1,
              // Force ScrollTrigger to call the height function again on resize
              invalidateOnRefresh: true,
            },
          },
        );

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
    },
    {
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
      <main className="flex h-fit w-full flex-col items-center bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top">
        <SlantedTitle flipped={true} bgColor={"bg-floyd-white"}>
          TRIPIE
          <br />
          TRAVEL & TOURS
        </SlantedTitle>

        {/* Project content */}
        <section className="-mt-12 mb-[4.1vh] flex h-fit w-full max-w-[1920px] flex-col items-center gap-y-24 bg-no-repeat p-8 xl:p-16">
          {/* Front Section */}
          <div className="relative grid h-full w-full max-w-200 grid-cols-4 grid-rows-[auto_auto_auto_auto] gap-x-4 gap-y-4 2xl:max-w-none 2xl:grid-cols-[1fr_1fr_1fr_1fr_465px] 2xl:grid-rows-[auto_auto] 2xl:gap-x-16">
            <ProjectDetails
              tools={["photoshop", "illustrator", "premiere", "canva"]}
              projectType="Business Organization"
              role="Marketing Manager"
              className="col-span-full col-start-1 row-start-1 justify-self-center 2xl:justify-self-start"
            />

            {/* Images */}
            {/* Intro Video */}
            <div
              className="border-floyd-black col-span-full row-start-3 h-full w-full border-8 2xl:col-span-4 2xl:row-start-2"
              ref={magaraIdeaFirstImageRef}
              onLoad={() => ScrollTrigger.refresh()}
            >
              <StreamableEmbed videoId="0i75qh"></StreamableEmbed>
            </div>

            <div className="col-span-full row-start-4 grid h-full w-full grid-cols-1 gap-4 md:grid-cols-2 md:grid-rows-1 2xl:col-span-4 2xl:col-start-1 2xl:row-start-3">
              {/* Reel 1 */}
              <div className="border-floyd-black flex aspect-9/16 h-full w-full border-8">
                <StreamableEmbed
                  videoId="m363bx"
                  className="h-[103%]! w-[103%]! -translate-x-1! -translate-y-2!"
                ></StreamableEmbed>
              </div>

              {/* Reel 2 */}
              <div
                className="border-floyd-black flex aspect-9/16 h-full w-full border-8"
                ref={magaraIdeaLastRowImagesRef}
              >
                <StreamableEmbed
                  videoId="92d6vt"
                  className="h-[103%]! w-[103%]! -translate-x-1! -translate-y-2!"
                ></StreamableEmbed>
              </div>
            </div>

            {/* Supporting text */}
            <div className="col-span-full row-start-2 flex h-full w-full flex-col items-center 2xl:col-span-1 2xl:col-start-5 2xl:row-span-2 2xl:row-start-2 2xl:items-start">
              <div
                className={clsx(
                  "flex h-full w-full items-center justify-center",
                  {
                    "3xl:top-[55dvh] 2xl:sticky 2xl:top-[50dvh] 2xl:h-fit 2xl:items-start":
                      is2xlHeight,
                  },
                )}
              >
                <div
                  className="prose prose-lg prose-pink-ink my-8 flex w-full flex-col xl:my-0 2xl:overflow-y-clip"
                  ref={magaraIdeaTextRef}
                >
                  <p>
                    <strong>Tripie Travel and Tours </strong>
                    is a trusted Philippine travel agency that provides
                    personalized travel solutions, including flights, hotels,
                    tour packages, cruises, visa assistance, and travel
                    insurance. Accredited by leading tourism organizations and
                    partnered with over 100 travel providers, Tripie is
                    committed to making every journey seamless, convenient, and
                    memorable.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Travel Carousel Posts Section */}
        <section className="flex h-fit w-full max-w-[1920px] flex-col items-center border-t-12 bg-[url(/assets/Textures/Texture_Content_Purple.webp)] bg-size-[100%_auto] bg-top p-8 xl:p-16">
          <div className="mt-8 flex h-fit w-full max-w-none justify-center">
            <h1 className="font-header text-floyd-yellow floyd-text-shadow-floyd-black mb-13.5 text-6xl tracking-wide">
              Travel Carousel Posts
            </h1>
          </div>

          {/* TODO: remove fixed height and use h-full */}
          <div className="grid h-full w-full gap-4 md:grid-cols-2 xl:grid-cols-3 xl:grid-rows-[auto_auto]">
            {iterableCarouselPostImages.map(([carouselPostSet, setLinks]) => (
              <div
                key={carouselPostSet}
                className="bg-floyd-pink border-floyd-black col-span-1 h-full w-full border-8"
              >
                <Carousel>
                  <CarouselContent>
                    {setLinks.map((image: tripieImages, key: number) => (
                      <CarouselItem key={key}>
                        <img
                          className={clsx(
                            "h-full w-full object-cover",
                            image.aspectRatio ?? "aspect-4/5",
                          )}
                          src={`/assets/Tripie/${image.link}`}
                          loading="lazy"
                          alt={image.link}
                        ></img>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious
                    className="bg-floyd-yellow border-floyd-black text-floyd-black disabled:bg-floyd-yellow/0 size-10.5 translate-x-16 border-3 drop-shadow-lg/38 active:scale-125 disabled:border-2"
                    size="icon-lg"
                    variant="default"
                    strokeWidth={4}
                    aria-label="Previous carousel image"
                  />
                  <CarouselNext
                    className="bg-floyd-yellow border-floyd-black text-floyd-black disabled:bg-floyd-yellow/0 size-10.5 -translate-x-16 border-3 drop-shadow-lg/38 active:scale-125 disabled:border-2"
                    size="icon-lg"
                    variant="default"
                    strokeWidth={4}
                    aria-label="Next carousel image"
                  />
                </Carousel>
              </div>
            ))}
          </div>
        </section>

        {/* Branding & Collaterals Section */}
        <section className="border-floyd-black flex h-fit w-full max-w-[1920px] flex-col items-center border-y-12 bg-[url(/assets/Textures/Texture_Content_Pink.webp)] bg-size-[100%_auto] bg-top p-8 xl:p-16">
          <div className="mt-8 flex h-fit w-fit max-w-none justify-center">
            <h1 className="font-header text-floyd-white floyd-text-shadow-floyd-black mb-13.5 text-6xl tracking-wide">
              Branding & Collaterals
            </h1>
          </div>
          {/* Branding */}
          <PhotoProvider>
            <div className="mb-16 grid h-full w-full gap-4 lg:grid-cols-2 2xl:mb-24 2xl:grid-cols-3 2xl:grid-rows-[auto_auto]">
              <PhotoView src="/assets/Tripie/Tripie_Brand_Bible_2.png">
                <img
                  src="/assets/Tripie/Tripie_Brand_Bible_2.webp"
                  className="aspect-16/9 border-floyd-black col-span-1 h-fit w-fit border-8 object-cover"
                  loading="lazy"
                  alt="Tripie Design Bible page for company overview"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/Tripie/Tripie_Brand_Bible_3.png">
                <img
                  src="/assets/Tripie/Tripie_Brand_Bible_3.webp"
                  className="aspect-16/9 border-floyd-black col-span-1 h-fit w-fit border-8 object-cover"
                  loading="lazy"
                  alt="Tripie Design Bible page for company mission and vision"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/Tripie/Tripie_Brand_Bible_5.png">
                <img
                  src="/assets/Tripie/Tripie_Brand_Bible_5.webp"
                  className="aspect-16/9 border-floyd-black col-span-1 h-fit w-fit border-8 object-cover"
                  loading="lazy"
                  alt="Tripie Design Bible page for minimum logo space"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/Tripie/Tripie_Brand_Bible_6.png">
                <img
                  src="/assets/Tripie/Tripie_Brand_Bible_6.webp"
                  className="aspect-16/9 border-floyd-black col-span-1 h-fit w-fit border-8 object-cover"
                  loading="lazy"
                  alt="Tripie Design Bible page for minimum logo size"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/Tripie/Tripie_Brand_Bible_10.png">
                <img
                  src="/assets/Tripie/Tripie_Brand_Bible_10.webp"
                  className="aspect-16/9 border-floyd-black col-span-1 h-fit w-fit border-8 object-cover"
                  loading="lazy"
                  alt="Tripie Design Bible page for color palette"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/Tripie/Tripie_Brand_Bible_12.png">
                <img
                  src="/assets/Tripie/Tripie_Brand_Bible_12.webp"
                  className="aspect-16/9 border-floyd-black col-span-1 h-fit w-fit border-8 object-cover"
                  loading="lazy"
                  alt="Tripie Design Bible page for typography"
                ></img>
              </PhotoView>
            </div>
          </PhotoProvider>

          {/* Collaterals */}
          <div className="grid h-full w-full gap-x-4 gap-y-4 lg:grid-cols-2 2xl:grid-cols-[25%_1fr_1fr_1fr_1fr] 2xl:grid-rows-[auto_auto_auto_auto] 2xl:gap-x-16">
            {/* Supporting text */}
            <div className="col-span-full mb-12 flex h-full w-full flex-col items-center 2xl:col-span-1 2xl:row-span-full 2xl:mb-0 2xl:items-start">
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
                  className="prose prose-lg prose-pink-ink my-8 flex w-full flex-col overflow-y-clip xl:my-0"
                  ref={magaraFrontTextRef}
                >
                  <h3 className="text-floyd-black">
                    As the Marketing Manager of Tripie Travel and Tours, I
                    develop and execute marketing strategies to increase brand
                    awareness and customer engagement.
                  </h3>
                  <p className="text-floyd-black">
                    I oversee promotional campaigns, manage social media
                    content, and lead the creative direction by designing
                    marketing materials, creating reusable design templates, and
                    maintaining brand consistency. I also review creative
                    outputs, provide feedback and revisions, and collaborate
                    with the team to deliver high-quality content that supports
                    the company's marketing goals.
                  </p>
                </div>
              </div>
            </div>

            {/* Images */}
            <PhotoProvider>
              <PhotoView src="/assets/Tripie/Tripie_Brand_Bible_14.png">
                <img
                  src="/assets/Tripie/Tripie_Brand_Bible_14.webp"
                  className="aspect-16/9 border-floyd-black h-full w-full border-8 object-cover object-bottom 2xl:col-span-4"
                  ref={magaraMainBannerRef}
                  onLoad={() => ScrollTrigger.refresh()}
                  loading="lazy"
                  alt="Tripie Design Bible page for social media guidelines about Carousel posts"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/Tripie/Tripie_Brand_Bible_15.png">
                <img
                  src="/assets/Tripie/Tripie_Brand_Bible_15.webp"
                  className="aspect-16/9 border-floyd-black h-full w-full border-8 object-cover object-bottom 2xl:col-span-4 2xl:col-start-2"
                  loading="lazy"
                  alt="Tripie Design Bible page for social media guidelines about Video content"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/Tripie/Tripie_Brand_Bible_16.png">
                <img
                  src="/assets/Tripie/Tripie_Brand_Bible_16.webp"
                  className="aspect-16/9 border-floyd-black h-full w-full border-8 object-cover object-bottom 2xl:col-span-4 2xl:col-start-2"
                  loading="lazy"
                  alt="Tripie Design Bible page for social media guidelines about Livestreams"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/Tripie/Tripie_Brand_Bible_19.png">
                <img
                  src="/assets/Tripie/Tripie_Brand_Bible_19.webp"
                  className="aspect-16/9 border-floyd-black h-full w-full border-8 object-cover object-bottom 2xl:col-span-4 2xl:col-start-2"
                  ref={magaraFrontLastRowImagesRef}
                  loading="lazy"
                  alt="Tripie Design Bible page for mockup marketing materials"
                ></img>
              </PhotoView>
            </PhotoProvider>
          </div>
        </section>
      </main>
    </>
  );
}

export default Tripie;
