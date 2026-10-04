import "../index.css";

import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";

import ProjectDetails from "@/ProjectDetails";

function ToLearn() {
  return (
    <>
      <main className="bg-komico-white flex h-fit w-full flex-col items-center bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top">
        {/* Project content */}
        <section className="-mt-12 mb-[4.1vh] flex h-fit w-full max-w-[1920px] flex-col p-8 xl:p-16">
          {/* Front Section */}
          <div className="grid h-full w-full grid-cols-1 gap-y-4 xl:grid-cols-[25%_1fr_1fr_1fr_1fr] xl:gap-x-24">
            <ProjectDetails
              projectType="Educational Technology Platform & Mobile Product"
              servicesProvided="Complete Brand Identity, Web & Platform Development, Graphic Design, High-Impact Advertisements, & Strategic Marketing Management"
              className="justify-self-center xl:col-span-full xl:justify-self-end"
            />

            {/* Supporting text */}
            <div className="col-span-1 row-span-1 my-8 flex h-full w-full flex-col items-center xl:my-0 xl:items-start xl:justify-center">
              <div className="prose prose-lg prose-neutral flex h-fit w-full flex-col justify-center overflow-clip">
                <p className="">
                  <strong>ToLearn</strong> is an educational technology platform
                  that simplifies access to personalized learning by allowing
                  students to book qualified tutors digitally. Inspired by the
                  convenience of ride-hailing applications, ToLearn connects
                  students with tutors through an intuitive booking system,
                  making one-on-one learning more accessible, flexible, and
                  efficient. The platform aims to bridge the gap between
                  students seeking academic support and educators looking to
                  share their expertise through a seamless digital experience.
                  <br />
                  <br />
                  EdTech platforms often struggle to engage students if the
                  digital experience and branding feel overly academic or
                  complex. To overcome this, <strong>Komiko Studio</strong>{" "}
                  partnered with <strong>ToLearn</strong> to build a fresh
                  visual identity and user-centric digital experience that
                  positions tutoring as seamless, modern, and accessible.
                </p>
              </div>
            </div>

            {/* Images */}
            <PhotoProvider>
              <div className="flex h-full w-full xl:col-span-4">
                <PhotoView src="/assets/ToLearn/Branding/ToLearn_Billboard_Mockup.png">
                  <img
                    src="/assets/ToLearn/Branding/ToLearn_Billboard_Mockup.webp"
                    className="border-komico-black aspect-1999/1545 h-full w-full border-8"
                    loading="eager"
                    alt="Mockup of ToLearn's billboard"
                  ></img>
                </PhotoView>
              </div>
            </PhotoProvider>
          </div>
        </section>

        {/* Brand Identity Section */}
        <section className="bg-komico-purple border-komico-black flex h-fit w-full max-w-[1920px] flex-col items-center border-t-12 bg-[url(/assets/Textures/Texture_Content_Purple.webp)] bg-size-[100%_auto] bg-top p-8 xl:p-16">
          <div className="mt-8 flex h-fit w-full max-w-none justify-center">
            <h1 className="font-header text-komico-yellow komico-text-shadow-komico-black mb-13.5 text-6xl tracking-wide">
              Brand Identity
            </h1>
          </div>

          <PhotoProvider>
            <div className="*:border-komico-black grid h-full w-full grid-rows-[auto_auto] gap-4 *:border-8 md:grid-cols-2 xl:grid-cols-3">
              <PhotoView src="/assets/ToLearn/Branding/ToLearn_Bible_1.png">
                <img
                  src="/assets/ToLearn/Branding/ToLearn_Bible_1.webp"
                  className="col-span-1 aspect-400/309 h-full w-full object-cover"
                  loading="lazy"
                  alt="Likha Tech Develoment's Design Bible page for Company overview"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/ToLearn/Branding/ToLearn_Bible_2.png">
                <img
                  src="/assets/ToLearn/Branding/ToLearn_Bible_2.webp"
                  className="col-span-1 aspect-400/309 h-full w-full object-cover"
                  loading="lazy"
                  alt="Likha Tech Develoment's Design Bible page for Company mission, vision, and value proposition"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/ToLearn/Branding/ToLearn_Bible_3.png">
                <img
                  src="/assets/ToLearn/Branding/ToLearn_Bible_3.webp"
                  className="col-span-1 aspect-400/309 h-full w-full object-cover"
                  loading="lazy"
                  alt="Likha Tech Develoment's Design Bible page for ToLearn logo overview"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/ToLearn/Branding/ToLearn_Bible_4.png">
                <img
                  src="/assets/ToLearn/Branding/ToLearn_Bible_4.webp"
                  className="col-span-1 aspect-400/309 h-full w-full object-cover"
                  loading="lazy"
                  alt="Likha Tech Develoment's Design Bible page for ToLearn logo variations"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/ToLearn/Branding/ToLearn_Bible_5.png">
                <img
                  src="/assets/ToLearn/Branding/ToLearn_Bible_5.webp"
                  className="col-span-1 aspect-400/309 h-full w-full object-cover"
                  loading="lazy"
                  alt="Likha Tech Develoment's Design Bible page for Company color palette"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/ToLearn/Branding/ToLearn_Bible_6.png">
                <img
                  src="/assets/ToLearn/Branding/ToLearn_Bible_6.webp"
                  className="col-span-1 aspect-400/309 h-full w-full object-cover"
                  loading="lazy"
                  alt="Likha Tech Develoment's Design Bible page for Company typography"
                ></img>
              </PhotoView>
            </div>
          </PhotoProvider>
        </section>

        {/* Collaterals Section */}
        <section className="bg-komico-black flex h-fit w-full max-w-[1920px] flex-col items-center bg-[url(/assets/Textures/Texture_Content_Black.webp)] bg-size-[100%_auto] bg-top p-8 xl:p-16">
          <div className="mt-8 flex h-fit w-full max-w-none justify-center">
            <h1 className="font-header text-komico-white komico-text-shadow-komico-purple mb-13.5 text-6xl tracking-wide">
              Collaterals
            </h1>
          </div>

          <PhotoProvider>
            <div className="grid h-full w-full grid-rows-[auto_auto] gap-4 *:aspect-1080/1350 md:grid-cols-2 xl:grid-cols-3">
              <PhotoView src="/assets/ToLearn/Posters/ToLearn_Poster_1.png">
                <img
                  src="/assets/ToLearn/Posters/ToLearn_Poster_1.webp"
                  className="col-span-1 h-full w-full object-cover"
                  loading="lazy"
                  alt="ToLearn research survey poster"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/ToLearn/Posters/ToLearn_Poster_2.png">
                <img
                  src="/assets/ToLearn/Posters/ToLearn_Poster_2.webp"
                  className="col-span-1 h-full w-full object-cover"
                  loading="lazy"
                  alt="ToLearn promotional poster"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/ToLearn/Posters/ToLearn_Poster_3.png">
                <img
                  src="/assets/ToLearn/Posters/ToLearn_Poster_3.webp"
                  className="col-span-1 h-full w-full object-cover"
                  loading="lazy"
                  alt="ToLearn research survey poster"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/ToLearn/Posters/ToLearn_Poster_4.png">
                <img
                  src="/assets/ToLearn/Posters/ToLearn_Poster_4.webp"
                  className="col-span-1 h-full w-full object-cover"
                  loading="lazy"
                  alt="ToLearn exhibit booth promotional poster"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/ToLearn/Posters/ToLearn_Poster_5.png">
                <img
                  src="/assets/ToLearn/Posters/ToLearn_Poster_5.webp"
                  className="col-span-1 h-full w-full object-cover"
                  loading="lazy"
                  alt="ToLearn merchandise promotional poster"
                ></img>
              </PhotoView>

              <PhotoView src="/assets/ToLearn/Posters/ToLearn_Poster_6.png">
                <img
                  src="/assets/ToLearn/Posters/ToLearn_Poster_6.webp"
                  className="col-span-1 h-full w-full object-cover"
                  loading="lazy"
                  alt="ToLearn exhibit booth promotional poster"
                ></img>
              </PhotoView>
            </div>
          </PhotoProvider>
        </section>
      </main>
    </>
  );
}

export default ToLearn;
