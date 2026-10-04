import { useRef, useEffect } from "react";

import "../index.css";

import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);

import ProjectDetails from "@/ProjectDetails";

import { useMediaQuery } from "react-responsive";

import clsx from "clsx";

function Magara() {
  // const magaraMainBannerRef = useRef<HTMLImageElement>(null);
  // const magaraFrontLastRowImagesRef = useRef<HTMLDivElement>(null);
  // const magaraFrontTextRef = useRef<HTMLDivElement>(null);

  const magaraIdeaFirstImageRef = useRef<HTMLImageElement>(null);
  const magaraIdeaLastRowImagesRef = useRef<HTMLDivElement>(null);
  const magaraIdeaTextRef = useRef<HTMLDivElement>(null);

  const videoRef = useRef<HTMLVideoElement>(null);

  const is2xlHeight = useMediaQuery({ query: "(min-height: 864px)" });

  useGSAP(
    () => {
      let mm = gsap.matchMedia(); // AI: moved inside the hook so React re-renders don't destroy it

      mm.add("(min-width: 1536px) and (min-height: 864px)", () => {
        //   gsap.fromTo(
        //     magaraFrontTextRef.current,
        //     {
        //       // GSAP reads the DOM directly when the animation initializes or refreshes.
        //       // No React state delays, no stale closures.
        //       height: () => `${magaraMainBannerRef.current?.offsetHeight || 0}px`,
        //     },
        //     {
        //       height: "auto",
        //       ease: "none",
        //       scrollTrigger: {
        //         trigger: magaraFrontLastRowImagesRef.current,
        //         start: "top 50%",
        //         end: "100% 50%",
        //         scrub: 1,
        //         // Force ScrollTrigger to call the height function again on resize
        //         invalidateOnRefresh: true,
        //       },
        //     },
        //   );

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
      <main
        className="bg-komico-white-pink flex h-fit w-full flex-col items-center bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top"
        id="magara"
      >
        {/* Project content */}
        <div className="-mt-12 mb-[4.1vh] flex h-fit w-full max-w-[1920px] flex-col gap-y-24 p-8 xl:-mt-32 xl:p-16 2xl:-mt-12">
          {/* Front Section */}
          <section className="grid h-full w-full gap-x-8 gap-y-4 xl:grid-cols-5 2xl:grid-cols-[465px_1fr_1fr_1fr_1fr] 2xl:grid-rows-[auto_auto_auto] 2xl:gap-x-16">
            {/* Supporting text */}
            <div className="row-start-2 flex h-full w-full flex-col items-start xl:col-span-2 xl:row-span-3 xl:pr-8 2xl:col-span-1 2xl:row-[2/-1] 2xl:pr-0">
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
                  // ref={magaraFrontTextRef}
                >
                  <h3>
                    Magara is a clothing brand which began with a simple
                    question: What if you could wear Filipino festivals?
                  </h3>
                  <p>
                    Inspired by the MassKara Festival's exuberant colors, masks,
                    and movement, the brand reimagines thrifted jeans as a
                    canvas for cultural storytelling. Our creative team set out
                    to explore how local traditions can evolve into a modern,
                    sustainable brand experience that empowers a new generation
                    to reconnect with heritage. Under a vision to transform each
                    pair into a one-of-a-kind piece of wearable art,
                    hand-painted garments were crafted to honor the festival's
                    spirit while reducing waste and elevating everyday fashion.
                  </p>
                </div>
              </div>
            </div>

            {/* Images Column */}
            <ProjectDetails
              projectType="Brand Strategy, Identity Design & E-Commerce Platform"
              servicesProvided="Complete Brand Identity, Custom Motifs & Design Bible, Product Packaging, Apparel Visuals, & E-Commerce Web Development"
              className="justify-self-center xl:col-span-3 xl:col-start-3 xl:row-start-1 xl:w-fit xl:place-self-end 2xl:col-span-4 2xl:col-start-2"
            />

            {/* Headline */}
            <PhotoProvider>
              <div className="row-start-3 flex h-full w-full flex-col xl:col-span-3 xl:col-start-3 xl:row-start-2 2xl:col-span-4 2xl:col-start-2">
                <PhotoView src="/assets/Magara/Magara_Headline.jpg">
                  <img
                    src="/assets/Magara/Magara_Headline.webp"
                    className="border-komico-black aspect-3337/1877 h-full w-full border-8 object-cover object-bottom"
                    // ref={magaraMainBannerRef}
                    // Force GSAP to recalculate sizes the moment the image fully renders
                    onLoad={() => ScrollTrigger.refresh()}
                    loading="eager"
                    alt="Magara Main Banner"
                  ></img>
                </PhotoView>
              </div>

              {/* Collage */}
              <div
                className="row-start-4 flex h-full w-full xl:col-span-3 xl:col-start-3 xl:row-start-3 2xl:col-span-4 2xl:col-start-2"
                // ref={magaraFrontLastRowImagesRef}
              >
                <PhotoView src="/assets/Magara/Magara_Products_2.jpg">
                  <img
                    src="/assets/Magara/Magara_Products_2.webp"
                    className="border-komico-black aspect-4756/1877 h-full w-full border-8 object-cover"
                    loading="eager"
                    alt="Showcase of Magara Pants"
                  ></img>
                </PhotoView>
              </div>
            </PhotoProvider>
          </section>

          {/* Idea Section */}
          <section className="grid h-full w-full gap-x-8 gap-y-4 xl:grid-cols-5 xl:grid-rows-[auto_auto_auto] 2xl:grid-cols-[1fr_1fr_1fr_1fr_465px] 2xl:gap-x-16">
            {/* Images */}
            <PhotoProvider>
              {/* Moodboard */}
              <div className="row-start-2 flex h-full w-full xl:col-span-3 xl:row-start-1 2xl:col-span-4">
                <PhotoView src="/assets/Magara/Magara_Process_1.jpg">
                  <img
                    src="/assets/Magara/Magara_Process_1.webp"
                    className="border-komico-black aspect-video h-full w-full border-8 object-cover object-bottom"
                    loading="lazy"
                    alt="Moodboard for Magara's design containing festival and motif references"
                  ></img>
                </PhotoView>
              </div>

              {/* Sketches */}
              <div className="row-start-3 flex h-full w-full xl:col-span-3 xl:row-start-2 2xl:col-span-4">
                <PhotoView src="/assets/Magara/Magara_Process_2.jpg">
                  <img
                    src="/assets/Magara/Magara_Process_2.webp"
                    className="border-komico-black aspect-4677/2395 h-full w-full border-8 object-cover"
                    loading="lazy"
                    alt="Sketches of Magara's logo and patterns"
                  ></img>
                </PhotoView>
              </div>

              {/* Finalized Symbols */}
              <div
                className="row-start-4 flex h-full w-full xl:col-span-3 xl:row-start-3 2xl:col-span-4"
                ref={magaraIdeaLastRowImagesRef}
              >
                <PhotoView src="/assets/Magara/Magara_Process_3.jpg">
                  <img
                    src="/assets/Magara/Magara_Process_3.webp"
                    className="border-komico-black aspect-3853/2480 h-full w-full border-8 object-cover"
                    loading="lazy"
                    alt="Finalized logo and motifs with corresponding names and meaning"
                  ></img>
                </PhotoView>
              </div>
            </PhotoProvider>

            {/* Supporting text */}
            <div className="row-start-1 flex h-full w-full flex-col items-start xl:col-span-2 xl:row-span-full xl:pl-8 2xl:col-span-1 2xl:pl-0">
              <div
                className={clsx(
                  "flex h-full w-full items-center justify-center",
                  {
                    "3xl:top-[45dvh] 2xl:sticky 2xl:top-[22dvh] 2xl:h-fit 2xl:items-start":
                      is2xlHeight,
                  },
                )}
              >
                <div
                  className="prose prose-lg prose-pink-ink my-8 flex h-auto w-full flex-col xl:my-0 2xl:overflow-y-clip"
                  // ref={magaraIdeaTextRef}
                >
                  <h1 className="font-header komico-text-shadow-komico-pink text-komico-yellow text-6xl tracking-wide 2xl:mt-1">
                    The Vision
                  </h1>
                  <p className="mt-0">
                    Gen Z in the Philippines has built a strong identity around
                    "ukay-ukay" or thrifting culture, reworking thrifted pieces,
                    personalizing them, and choosing sustainability over fast
                    fashion.
                    <br />
                    <br />
                    We thought: if festival culture feels distant to younger
                    generations, then the most natural way to reconnect them is
                    through something they already value: self-expression
                    through upcycled clothing.
                    <br />
                    <br />
                    To bring this vision to life, Komiko Studio developed a
                    comprehensive service package for Magara—blending custom
                    digital storytelling, social media strategy, and brand asset
                    development to position the upcycled clothing line as a
                    modern cultural movement.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Brand Identity Section */}
        <section className="flex h-fit w-full max-w-[1920px] flex-col items-center bg-black bg-[url(/assets/Textures/Texture_Content_Black.webp)] bg-size-[100%_auto] bg-top p-5 xl:p-10">
          <div className="flex h-fit w-full max-w-none flex-col-reverse items-center justify-center px-4 md:mt-12.5 md:flex-row md:items-start md:justify-between">
            <h1 className="font-header text-komico-yellow komico-text-shadow-komico-pink mb-13.5 text-center text-6xl tracking-wide md:text-left">
              Brand Identity
            </h1>
            <img
              className="mt-10 mb-8 aspect-688/963 h-15 w-fit md:mt-0 md:mb-0"
              src="/assets/Magara/Magara_Logo.png"
              loading="lazy"
              alt="Magara Logo"
            ></img>
          </div>

          {/* Images */}
          <PhotoProvider>
            <div className="grid h-full w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[auto_auto]">
              {/* Typography */}
              <PhotoView src="/assets/Magara/Magara_Bible-Book_2.jpg">
                <img
                  src="/assets/Magara/Magara_Bible-Book_2.webp"
                  className="col-start-1 aspect-3853/2977 h-full w-full object-cover"
                  loading="lazy"
                  alt="Magara Design Bible page for typography"
                ></img>
              </PhotoView>

              {/* Book Mockup */}
              <PhotoView src="/assets/Magara/Magara_Bible-Book_Mockup.jpg">
                <img
                  src="/assets/Magara/Magara_Bible-Book_Mockup.webp"
                  className="col-span-full col-start-1 row-start-1 aspect-3853/2977 h-full w-full object-cover lg:col-span-1 lg:col-start-2"
                  loading="lazy"
                  alt="Mockup of Magara Design Bible booklet"
                ></img>
              </PhotoView>

              {/* Colors */}
              <PhotoView src="/assets/Magara/Magara_Bible-Book_1.jpg">
                <img
                  src="/assets/Magara/Magara_Bible-Book_1.webp"
                  className="aspect-3853/2977 h-full w-full object-cover"
                  loading="lazy"
                  alt="Magara Design Bible page for color percentage guide"
                ></img>
              </PhotoView>

              {/* Patterns */}
              <div className="col-span-full grid h-full w-full md:grid-cols-2 md:grid-rows-1">
                <PhotoView src="/assets/Magara/Magara_Bible-Book_3.jpg">
                  <img
                    src="/assets/Magara/Magara_Bible-Book_3.webp"
                    className="col-span-1 aspect-3853/2977 h-full w-full object-cover"
                    loading="lazy"
                    alt="Magara Design Bible page for patterns"
                  ></img>
                </PhotoView>

                {/* Assets */}
                <PhotoView src="/assets/Magara/Magara_Bible-Book_4.jpg">
                  <img
                    src="/assets/Magara/Magara_Bible-Book_4.webp"
                    className="col-span-1 aspect-3853/2977 h-full w-fit object-cover"
                    loading="lazy"
                    alt="Magara Design Bible page for brand assets"
                  ></img>
                </PhotoView>
              </div>
            </div>
          </PhotoProvider>
        </section>

        {/* Development Section */}
        <section className="bg-komico-white-pink flex h-fit w-full max-w-[1920px] flex-col items-center bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top p-8 xl:p-16">
          <h1 className="font-header text-komico-yellow komico-text-shadow-komico-pink mt-12.5 mb-13.5 text-4xl md:text-6xl">
            Development
          </h1>

          {/* Images */}
          <PhotoProvider>
            <div className="grid h-fit w-full gap-4 md:grid-cols-[auto_25%]">
              {/* Carousel */}
              <video
                autoPlay
                muted
                loop
                playsInline
                ref={videoRef}
                className="border-komico-black col-span-1 h-full w-full border-8"
                aria-label="Drafts of Magara pants with their corresponding reference"
              >
                <source
                  src="/assets/Magara/Magara_Development_1_v2.mp4"
                  type="video/mp4"
                ></source>
              </video>

              {/* Painting */}
              <PhotoView src="/assets/Magara/Magara_Development_2.jpg">
                <img
                  src="/assets/Magara/Magara_Development_2.webp"
                  className="border-komico-black col-span-1 aspect-2/3 h-full w-full border-8"
                  loading="lazy"
                  alt="One of Magara's members painting a pair of pants by hand"
                ></img>
              </PhotoView>

              {/* Booth */}
              <div className="col-span-full flex h-full w-full">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  ref={videoRef}
                  className="border-komico-black h-full w-full border-8"
                  aria-label="Sketch and mockup of Magara's exhibit booth"
                >
                  <source
                    src="/assets/Magara/Magara_Development_3.mp4"
                    type="video/mp4"
                  ></source>
                </video>
              </div>
            </div>
          </PhotoProvider>
        </section>

        {/* Products Section */}
        <section className="bg-komico-pink border-komico-black flex h-fit w-full max-w-[1920px] flex-col items-center border-y-12 bg-[url(/assets/Textures/Texture_Content_Pink.webp)] bg-size-[100%_auto] bg-top p-8 xl:p-16">
          <h1 className="font-header text-komico-white komico-text-shadow-komico-black mt-12.5 mb-13.5 text-6xl">
            Products
          </h1>

          <PhotoProvider>
            <div className="grid h-full w-full gap-4 lg:grid-cols-2">
              {/* Collage 1 */}
              <PhotoView src="/assets/Magara/Magara_Products_1.jpg">
                <img
                  src="/assets/Magara/Magara_Products_1.webp"
                  className="border-komico-black col-span-1 aspect-1679/978 h-fit w-full border-8 object-cover lg:col-span-2"
                  loading="lazy"
                  alt="Collage of Magara's design shown through apparel, product tag, and ID card"
                ></img>
              </PhotoView>

              {/* Uniform */}
              <PhotoView src="/assets/Magara/Magara_Products_3.jpg">
                <img
                  src="/assets/Magara/Magara_Products_3.webp"
                  className="border-komico-black col-span-1 aspect-3853/2977 h-fit w-fit border-8 object-cover"
                  loading="lazy"
                  alt="Magara corporate uniform"
                ></img>
              </PhotoView>

              {/* Collage 2 */}
              <PhotoView src="/assets/Magara/Magara_Products_4.jpg">
                <img
                  src="/assets/Magara/Magara_Products_4.webp"
                  className="border-komico-black col-span-1 aspect-3853/2977 h-fit w-fit border-8 object-cover"
                  loading="lazy"
                  alt="Magara product tags"
                ></img>
              </PhotoView>
            </div>
          </PhotoProvider>
        </section>

        {/* Store Website Section */}
        <section className="bg-komico-black flex h-fit w-full max-w-[1920px] flex-col items-center bg-[url(/assets/Textures/Texture_Content_Black.webp)] bg-size-[100%_auto] bg-top p-8 xl:p-16">
          <h1 className="font-header text-komico-yellow komico-text-shadow-komico-pink mt-12.5 mb-13.5 text-6xl">
            Store Website
          </h1>

          <PhotoProvider>
            <div className="grid h-full w-full grid-cols-1 gap-4 2xl:grid-cols-2">
              <video
                autoPlay
                muted
                loop
                playsInline
                ref={videoRef}
                className="col-span-1 h-full w-full object-cover"
                aria-label="Magara Store website homepage with the eyes of the mask looking towards the visitor's mouse cursor"
              >
                <source
                  src="/assets/Magara/Magara_Website_Home.mp4"
                  type="video/mp4"
                ></source>
              </video>

              <video
                autoPlay
                muted
                loop
                playsInline
                ref={videoRef}
                className="object-cover-8 col-span-1 h-full w-full"
                aria-label="Magara Store website products page with revolving previews of the pants"
              >
                <source
                  src="/assets/Magara/Magara_Website_Products.mp4"
                  type="video/mp4"
                ></source>
              </video>
            </div>
          </PhotoProvider>
        </section>
      </main>
    </>
  );
}

export default Magara;
