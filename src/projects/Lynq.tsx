import "../index.css";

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
      <main className="bg-floyd-white flex h-fit w-full flex-col items-center bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top">
        {/* Project title (slanted yellow bar) */}
        <SlantedTitle bgColor="bg-floyd-white">LYNQ MEDIA</SlantedTitle>

        {/* Project content */}
        <section className="-mt-12 mb-[4.1vh] flex h-fit w-fit max-w-[1920px] flex-col justify-center p-8 xl:p-16 xl:pb-8">
          {/* Front Section */}
          <div className="grid h-full w-full max-w-300 grid-cols-1 gap-y-4">
            <ProjectDetails
              projectType="Startup Business"
              role="Co-Founder & Marketing Head"
              tools={["photoshop", "illustrator", "canva"]}
              className="justify-self-center xl:col-span-full xl:mb-8"
            />

            {/* Supporting text */}
            <div className="row-span-1 mt-8 flex h-full w-full flex-col items-center xl:my-0 xl:items-start xl:justify-center">
              <div className="prose prose-lg prose-neutral flex h-fit w-full flex-col justify-center overflow-clip">
                <p className="">
                  <strong>LYNQ Media</strong> is a creative marketing agency
                  that helps businesses grow through strategic branding, graphic
                  design, website development, digital marketing, and content
                  creation.
                </p>
              </div>
            </div>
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
              As the Co-Founder and Marketing Director, I lead the agency's
              branding and marketing initiatives, develop creative strategies,
              oversee visual identity and campaign execution, and collaborate
              with clients to deliver impactful digital solutions that
              strengthen their brand presence and drive business growth.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

export default Clavel;
