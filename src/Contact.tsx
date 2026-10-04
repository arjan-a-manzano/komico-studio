import { Link } from "react-router";
import "./index.css";

function Contact() {
  return (
    <>
      <div
        className="bg-komico-white border-komico-black flex h-fit w-full justify-center border-b-12 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top py-16"
        id="contacts"
      >
        {/* 
        HEADER
        */}
        <div className="flex h-full w-full flex-col items-center">
          <div className="flex h-full w-full flex-col items-center">
            <div className="flex w-full justify-center pt-8 pb-8">
              <h2 className="font-header text-komico-yellow komico-text-shadow-komico-blue text-center text-6xl">
                CONTACT US
              </h2>
            </div>

            {/* PAGE CONTENT */}
            <div className="bg-komico-yellow border-komico-black h-full max-h-120 min-h-full w-full max-w-3xl min-w-80 border-y-8 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp),url(/assets/Textures/Texture_Slanted-Title.webp)] bg-size-[250%_auto,100%_auto] bg-top bg-no-repeat p-4 bg-blend-darken md:p-8">
              <div className="grid grid-cols-[auto_1fr_auto] grid-rows-[auto_auto_auto_auto_auto] *:content-center">
                <h2 className="font-header col-span-full pt-4 text-5xl md:col-span-2 md:pb-4 md:text-6xl">
                  KOMICO
                  <br />
                  STUDIO
                </h2>
                <p className="col-span-full pb-2 text-2xl md:col-span-1 md:-translate-y-6 md:content-end! md:justify-self-end md:pb-0 md:text-right md:text-3xl"></p>
                <h4 className="font-header translate-y-0.5 text-right text-lg md:text-4xl">
                  Email
                </h4>
                <div className="border-komico-black mx-1 w-[1fr] translate-y-[-30%] border-b-2 border-dashed md:translate-y-[-25%]"></div>
                <Link
                  to="mailto:komicostudio.ph@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <p className="text-lg font-bold hover:underline md:text-3xl">
                    komicostudio.ph@gmail.com
                  </p>
                </Link>
                <h4 className="font-header translate-y-0.5 text-right text-lg md:text-4xl">
                  Phone
                </h4>
                <div className="border-komico-black mx-1 w-[1fr] translate-y-[-30%] border-b-2 border-dashed md:translate-y-[-25%]"></div>
                <p className="text-lg font-bold md:text-3xl">
                  +63 0960 395 1218
                </p>
                <h4 className="font-header translate-y-0.5 text-right text-lg md:text-4xl">
                  Facebook
                </h4>
                <div className="border-komico-black mx-1 w-[1fr] translate-y-[-30%] border-b-2 border-dashed md:translate-y-[-25%]"></div>
                <Link to="/" target="_blank" rel="noopener noreferrer">
                  <p className="text-lg font-bold hover:underline md:text-3xl">
                    Komico Studio
                  </p>
                </Link>
                <h4 className="font-header translate-y-0.5 text-right text-lg md:text-4xl">
                  Instagram
                </h4>
                <div className="border-komico-black mx-1 w-[1fr] translate-y-[-30%] border-b-2 border-dashed md:translate-y-[-25%]"></div>
                <Link to="/" target="_blank" rel="noopener noreferrer">
                  <p className="text-lg font-bold hover:underline md:text-3xl">
                    komicostudio.ph
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;
