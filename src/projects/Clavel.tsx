import "../index.css";

import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";

import ProjectDetails from "@/ProjectDetails";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import clsx from "clsx";

function Clavel() {
  interface clavelImages {
    link: string;
    aspectRatio?: string;
  }

  interface clavelCarouselImages {
    clavelPicks: clavelImages[];
    whatsNext: clavelImages[];
  }

  const carouselPostImages: clavelCarouselImages = {
    clavelPicks: [
      { link: "Clavel_Picks.webp" },
      { link: "Clavel_Picks_1.webp" },
      { link: "Clavel_Picks_2.webp" },
      { link: "Clavel_Picks_3.webp" },
    ],
    whatsNext: [
      { link: "Clavel_Whats-Next-May-2026.webp" },
      { link: "Clavel_Whats-Next-May-2026_1.webp" },
      { link: "Clavel_Whats-Next-May-2026_2.webp" },
      { link: "Clavel_Whats-Next-May-2026_3.webp" },
      { link: "Clavel_Whats-Next-May-2026_4.webp" },
    ],
  };

  const iterableCarouselPostImages = Object.entries(carouselPostImages);

  return (
    <>
      <main className="bg-komico-white flex h-fit w-full flex-col items-center bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top">
        {/* Project content */}
        <section className="-mt-12 mb-[4.1vh] flex h-fit w-fit max-w-[1920px] flex-col justify-center p-8 xl:p-16">
          {/* Front Section */}
          <div className="grid h-full w-full max-w-300 grid-cols-1 gap-y-4 overflow-clip xl:grid-cols-2 xl:gap-x-16">
            <ProjectDetails
              projectType="Multimedia Corporation / Agency Collaboration"
              servicesProvided="Multimedia Design, Strategic Social Media Content Production, Graphic Design, & Digital Marketing Support"
              className="justify-self-center xl:col-span-full xl:mb-8"
            />

            {/* Supporting text */}
            <div className="row-span-1 my-8 flex h-full w-full flex-col items-center xl:col-span-1 xl:my-0 xl:items-start xl:justify-center">
              <div className="prose prose-lg prose-neutral flex h-fit w-full flex-col justify-center overflow-clip">
                <p className="">
                  In a fast-moving digital landscape, media agencies must
                  constantly produce high-end visuals and culturally relevant
                  content that grab attention across multiple platforms. To
                  support this demand, <strong>Komiko Studio</strong>{" "}
                  collaborated with <strong>Clavel</strong> to scale up creative
                  asset production and execute high-impact social media layouts.
                </p>
              </div>
            </div>

            {/* Images */}
            <PhotoProvider>
              <div className="flex h-full w-full xl:col-span-1">
                <PhotoView src="/assets/Clavel/Clavel_Main-Banner.jpg">
                  <img
                    src="/assets/Clavel/Clavel_Main-Banner.webp"
                    className="border-komico-black aspect-720/900 h-full w-full border-8"
                    loading="eager"
                    alt="Mockup of ToLearn's billboard"
                  ></img>
                </PhotoView>
              </div>
            </PhotoProvider>
          </div>
        </section>

        {/* Collaterals Section */}
        <section className="bg-komico-black flex h-fit w-full max-w-[1920px] flex-col items-center bg-[url(/assets/Textures/Texture_Content_Black.webp)] bg-size-[100%_auto] bg-top p-8 xl:p-16">
          <div className="mt-8 mb-13.5 flex h-fit w-full max-w-none justify-center">
            <h1 className="font-header text-komico-white text-6xl tracking-wide">
              Carousel Posts
            </h1>
          </div>

          <div className="grid h-full w-full gap-4 *:aspect-1080/1350 md:grid-cols-2 xl:max-w-300">
            {iterableCarouselPostImages.map(([carouselPostSet, setLinks]) => (
              <div key={carouselPostSet} className="col-span-1 h-full w-full">
                <Carousel>
                  <CarouselContent>
                    {setLinks.map((image: clavelImages, key: number) => (
                      <CarouselItem key={key}>
                        <img
                          className={clsx(
                            "h-full w-full object-cover",
                            image.aspectRatio ?? "aspect-4/5",
                          )}
                          src={`/assets/Clavel/${image.link}`}
                          loading="lazy"
                          alt={image.link}
                        ></img>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious
                    className="bg-komico-yellow border-komico-black text-komico-black disabled:bg-komico-yellow/0 size-10.5 translate-x-16 border-3 drop-shadow-lg/38 active:scale-125 disabled:border-2"
                    size="icon-lg"
                    variant="default"
                    strokeWidth={4}
                    aria-label="Previous carousel image"
                  />
                  <CarouselNext
                    className="bg-komico-yellow border-komico-black text-komico-black disabled:bg-komico-yellow/0 size-10.5 -translate-x-16 border-3 drop-shadow-lg/38 active:scale-125 disabled:border-2"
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
      </main>
    </>
  );
}

export default Clavel;
