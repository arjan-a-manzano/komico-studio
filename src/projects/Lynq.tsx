import "../index.css";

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
  interface lynqImages {
    link: string;
    aspectRatio?: string;
  }

  interface lynqCarouselImages {
    lynqOffering: lynqImages[];
    lynqChoice: lynqImages[];
  }

  const carouselPostImages: lynqCarouselImages = {
    lynqOffering: [
      { link: "Lynq_Ad-Poster_Offering_1.webp" },
      { link: "Lynq_Ad-Poster_Offering_2.webp" },
    ],
    lynqChoice: [
      { link: "Lynq_Ad-Poster_Choice_1.webp" },
      { link: "Lynq_Ad-Poster_Choice_2.webp" },
      { link: "Lynq_Ad-Poster_Choice_3.webp" },
      { link: "Lynq_Ad-Poster_Choice_4.webp" },
    ],
  };

  const iterableCarouselPostImages = Object.entries(carouselPostImages);

  return (
    <>
      <main className="bg-komico-white flex h-fit w-full flex-col items-center bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top">
        {/* Project content */}
        <section className="-mt-12 mb-[4.1vh] flex h-fit w-fit max-w-[1920px] flex-col justify-center p-8 xl:p-16 xl:pb-8">
          {/* Front Section */}
          <div className="grid h-full w-full max-w-300 grid-cols-1 gap-y-4">
            <ProjectDetails
              projectType="Creative Marketing Agency & Digital Partner"
              servicesProvided="Complete Brand Identity, Graphic Design, Strategic Marketing Management, High-Impact Advertisements, & Social Media Production"
              className="justify-self-center xl:col-span-full xl:mb-8"
            />

            {/* Supporting text */}
            <div className="row-span-1 mt-8 flex h-full w-full flex-col items-center xl:my-0 xl:items-start xl:justify-center">
              <div className="prose prose-lg prose-neutral flex h-fit w-full flex-col justify-center overflow-clip">
                <p className="">
                  In a fast-evolving digital market, creative agencies must
                  constantly innovate their visual positioning and advertising
                  strategies to capture client engagement and showcase core
                  service offerings. To amplify its market reach and scale
                  client acquisition, <strong>Komiko Studio</strong>{" "}
                  collaborated with <strong>Lynq Media</strong> to refine its
                  visual communications and execute dynamic campaign materials.
                  Komiko Studio executed a comprehensive brand, marketing, and
                  creative production framework for Lynq Media.
                </p>
              </div>
            </div>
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
                    {setLinks.map((image: lynqImages, key: number) => (
                      <CarouselItem key={key}>
                        <img
                          className={clsx(
                            "h-full w-full object-cover",
                            image.aspectRatio ?? "aspect-4/5",
                          )}
                          src={`/assets/Lynq/${image.link}`}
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
