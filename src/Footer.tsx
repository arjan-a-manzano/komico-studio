import "./index.css";

import { Link } from "react-router";

interface FooterProps {
  className?: string;
}

function Footer({ className = "" }: FooterProps) {
  return (
    <>
      <div
        className={`bg-komico-blue flex h-fit justify-center bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-cover bg-repeat-y bg-blend-multiply ${className}`}
      >
        <div className="mb-16 grid h-full w-full max-w-[1920px] grid-cols-1 grid-rows-[auto_auto] p-8 md:grid-cols-4 md:grid-rows-1 xl:p-16">
          <div className="col-span-1 row-start-1 flex flex-col gap-4 md:col-start-1">
            <img
              className="h-20 object-scale-down object-left"
              src="/assets/Komico_Logos/Komico_Logo_Stacked_Bordered.webp"
              loading="lazy"
            ></img>
          </div>
          <div className="*:text-komico-yellow *:font-header *:hover:text-komico-black *:komico-text-shadow-komico-black *:hover:komico-text-shadow-komico-yellow col-span-1 row-start-2 mt-12 flex h-fit w-full flex-col gap-6 *:text-xl *:transition *:duration-250 *:ease-in-out md:col-span-3 md:row-start-1 md:mt-0 md:flex-row md:justify-end md:gap-16">
            <Link to="/">Home</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/#book">Book</Link>
            <Link to="/#contacts">Contact</Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
