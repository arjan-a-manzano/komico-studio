import "../index.css";

import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";

import SlantedTitle from "@/SlantedTitle";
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
      <main className="bg-floyd-white flex h-fit w-full flex-col items-center bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top">
        {/* Project title (slanted yellow bar) */}
        <SlantedTitle bgColor="bg-floyd-white">CLAVEL</SlantedTitle>

        {/* Project content */}
        <section className="-mt-12 mb-[4.1vh] flex h-fit w-fit max-w-[1920px] flex-col justify-center p-8 xl:p-16">
          {/* Front Section */}
          <div className="grid h-full w-full max-w-300 grid-cols-1 gap-y-4 overflow-clip xl:grid-cols-2 xl:gap-x-16">
            <ProjectDetails
              projectType="Multimedia Corporation"
              role="Graphic Designer Intern"
              tools={["photoshop", "premiere"]}
              className="justify-self-center xl:col-span-full xl:mb-8"
            />

            {/* Supporting text */}
            <div className="row-span-1 my-8 flex h-full w-full flex-col items-center xl:col-span-1 xl:my-0 xl:items-start xl:justify-center">
              <div className="prose prose-lg prose-neutral flex h-fit w-full flex-col justify-center overflow-clip">
                <p className="">
                  <strong>Clavel Media</strong> is a creative media agency
                  specializing in branding, graphic design, digital marketing,
                  and content creation. As a Graphic Design Intern, I
                  collaborated with the creative team to develop engaging visual
                  assets for digital and print media, ensuring designs aligned
                  with client branding and marketing objectives.
                </p>
              </div>
            </div>

            {/* Images */}
            <PhotoProvider>
              <div className="flex h-full w-full xl:col-span-1">
                <PhotoView src="/assets/Clavel/Clavel_Main-Banner.jpg">
                  <img
                    src="/assets/Clavel/Clavel_Main-Banner.webp"
                    className="border-floyd-black aspect-720/900 h-full w-full border-8"
                    loading="eager"
                    alt="Mockup of ToLearn's billboard"
                  ></img>
                </PhotoView>
              </div>
            </PhotoProvider>
          </div>
        </section>

        {/* Collaterals Section */}
        <section className="bg-floyd-black flex h-fit w-full max-w-[1920px] flex-col items-center bg-[url(/assets/Textures/Texture_Content_Black.webp)] bg-size-[100%_auto] bg-top p-8 xl:p-16">
          <div className="mt-8 mb-13.5 flex h-fit w-full max-w-none justify-center">
            <h1 className="font-header text-floyd-white text-6xl tracking-wide">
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

          <div className="prose prose-lg prose-neutral-inverse mt-8 flex max-w-none justify-center py-8 xl:mt-16 xl:py-0">
            <p className="text-floyd-white lg:w-1/2">
              During my internship, I gained hands-on experience in creating
              social media graphics, marketing materials, and brand identity
              assets while strengthening my skills in visual communication and
              creative problem-solving.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

export default Clavel;
