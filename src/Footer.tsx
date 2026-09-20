import "./index.css";

import { Link } from "react-router";

interface FooterProps {
  className?: string;
}

function Footer({ className = "" }: FooterProps) {
  return (
    <>
      <div className={`bg-floyd-blue flex h-fit justify-center bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-cover bg-repeat-y bg-blend-multiply ${className}`}>
        <div className="mb-16 grid h-full w-full max-w-[1920px] grid-cols-1 grid-rows-[auto_auto] p-8 md:grid-cols-4 md:grid-rows-1 xl:p-16">
          <div className="col-span-1 row-start-1 flex flex-col gap-4 md:col-start-1">
            <img
              className="h-20 object-scale-down object-left"
              src="/assets/Floyd_Logos/Floyd-Logo_Solid_Yellow.webp"
              loading="lazy"
            ></img>
            <p className="text-floyd-yellow leading-5 md:w-50 lg:w-fit">
              Graphic Designer based on
              <br />
              Valenzeula City, Philippines
            </p>
          </div>
          <div className="*:text-floyd-yellow *:font-header *:hover:text-floyd-white col-span-1 row-start-2 mt-12 flex h-fit w-full flex-col gap-6 *:text-lg *:transition *:duration-250 *:ease-in-out md:col-span-3 md:row-start-1 md:mt-0 md:flex-row md:justify-end md:gap-16">
            <Link to="/">Home</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
