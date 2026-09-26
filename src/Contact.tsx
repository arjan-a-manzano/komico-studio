import "./index.css";

import NavbarLargeScreen from "./NavbarLargeScreen.tsx";
import Footer from "./Footer.tsx";
import NavbarPhone from "./NavbarPhone.tsx";

function Contact() {
  return (
    <>
      <title>Contact | Floyd Escuadra</title>

      <NavbarLargeScreen />
      <NavbarPhone />

      <div className="bg-floyd-white border-floyd-black flex h-fit w-full justify-center border-b-12 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top">
        {/* 
        HEADER
        */}
        <div className="flex h-full w-full flex-col items-center gap-y-32">
          <div className="flex h-full w-full flex-col items-center">
            <div className="flex w-full justify-center pt-32 pb-8 md:pt-40">
              <h2 className="font-header text-floyd-yellow floyd-text-shadow-floyd-blue text-6xl">
                CONTACTS
              </h2>
            </div>

            {/* PAGE CONTENT */}
            <div className="bg-floyd-yellow border-floyd-black h-full max-h-120 min-h-full w-full max-w-3xl min-w-80 border-y-8 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp),url(/assets/Textures/Texture_Slanted-Title.webp)] bg-size-[250%_auto,_100%_auto] bg-top bg-no-repeat p-4 bg-blend-darken md:p-8">
              <div className="grid grid-cols-[auto_1fr_auto] grid-rows-[auto_auto_auto_auto_auto] *:content-center">
                <h2 className="font-header col-span-full pt-4 text-5xl md:col-span-2 md:pb-4 md:text-6xl">
                  FLOYD
                  <br />
                  ESCUADRA
                </h2>
                <p className="col-span-full pb-2 text-2xl md:col-span-1 md:-translate-y-6 md:content-end! md:justify-self-end md:pb-0 md:text-right md:text-3xl">
                  Open for job opportunities
                </p>
                <h4 className="font-header translate-y-0.5 text-right text-lg md:text-4xl">
                  Email
                </h4>
                <div className="border-floyd-black mx-1 w-[1fr] translate-y-[-30%] border-b-2 border-dashed md:translate-y-[-25%]"></div>
                <p className="text-lg font-bold md:text-3xl">
                  escuadrafloyd1@gmail.com
                </p>
                <h4 className="font-header translate-y-0.5 text-right text-lg md:text-4xl">
                  Phone
                </h4>
                <div className="border-floyd-black mx-1 w-[1fr] translate-y-[-30%] border-b-2 border-dashed md:translate-y-[-25%]"></div>
                <p className="text-lg font-bold md:text-3xl">
                  +63 0960 395 1218
                </p>
                <h4 className="font-header translate-y-0.5 text-right text-lg md:text-4xl">
                  LinkedIn
                </h4>
                <div className="border-floyd-black mx-1 w-[1fr] translate-y-[-30%] border-b-2 border-dashed md:translate-y-[-25%]"></div>
                <p className="text-lg font-bold md:text-3xl">Floyd Escuadra</p>
                <h4 className="font-header translate-y-0.5 text-right text-lg md:text-4xl">
                  Location
                </h4>
                <div className="border-floyd-black mx-1 w-[1fr] translate-y-[-30%] border-b-2 border-dashed md:translate-y-[-25%]"></div>
                <p className="text-lg font-bold md:text-3xl">
                  Valenzuela City, Philippines
                </p>
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col items-center justify-center">
            <h2
              className="font-header text-floyd-yellow floyd-text-shadow-floyd-blue my-8 text-6xl"
              id="resume"
            >
              RESUME
            </h2>
            <div className="h-screen w-full">
              <iframe
                src="https://drive.google.com/file/d/1xFpzjmivgIYQTqRvy399QK7vKOdxpuIm/preview"
                width="100%"
                height="100%"
              ></iframe>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Contact;
