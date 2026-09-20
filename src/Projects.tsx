import "./index.css";

import { Outlet, NavLink, Link } from "react-router";

import clsx from "clsx";

import Footer from "./Footer";
import NavbarPhone from "./NavbarPhone";
import CTA from "./CTA";

function Projects() {
  const BaseNavLinkStyle =
    "text-lg transition duration-250 ease-in-out hover:text-floyd-blue text-floyd-yellow";
  const InactiveNavLinkStyle = "font-normal";
  const ActiveNavLinkStyle = "font-bold";

  return (
    <>
      {/* 
      CUSTOM NAVBAR
      */}
      {/* Pinned right corner logo */}
      <div className="pointer-events-none fixed left-1/2 z-50 flex h-fit w-dvw max-w-[1920px] -translate-x-1/2 justify-end p-4">
        <NavLink to="/" className={"pointer-events-auto"}>
          <img
            className="aspect-559/300 h-12 drop-shadow-lg/38"
            src="/assets/Floyd_Logos/Floyd-Logo_Colored_Yellow-Blue.webp"
            alt="Floyd Escuadra Logo"
            loading="eager"
          ></img>
        </NavLink>
      </div>

      <div className="bg-floyd-black relative z-4 flex h-fit w-full justify-center bg-[url(/assets/Textures/Texture_Content_Black.webp)] bg-size-[100%_auto] bg-top shadow-[0px_3px_3px_#00000050]">
        <div className="grid h-fit w-full max-w-[1920px] grid-cols-1 grid-rows-[32px_auto] items-center justify-stretch overflow-hidden p-6 xl:h-20 xl:grid-cols-[auto_1fr_90px] xl:grid-rows-1 2xl:grid-cols-[1fr_3fr_1fr]">
          {/* Page title */}
          <Link
            to="/projects"
            className="font-header text-floyd-yellow floyd-text-shadow-floyd-blue translate-y-1 text-5xl"
          >
            PROJECTS
          </Link>

          {/* Pagination links */}
          <div className="mt-8 grid w-full grid-cols-[repeat(auto-fill,minmax(25%,auto))] items-center justify-center gap-8 *:text-center *:leading-5 lg:flex lg:flex-row xl:mt-0 xl:gap-0 2xl:gap-8">
            <NavLink
              to="magara"
              className={({ isActive }) =>
                clsx("xl:ml-8 2xl:ml-0", `${BaseNavLinkStyle}`, {
                  [`${ActiveNavLinkStyle}`]: isActive,
                  [`${InactiveNavLinkStyle}`]: !isActive,
                })
              }
            >
              Magara
            </NavLink>

            <NavLink
              to="tripie"
              className={({ isActive }) =>
                clsx("xl:ml-8 2xl:ml-0", `${BaseNavLinkStyle}`, {
                  [`${ActiveNavLinkStyle}`]: isActive,
                  [`${InactiveNavLinkStyle}`]: !isActive,
                })
              }
            >
              Tripie Travel & Tours
            </NavLink>

            <NavLink
              to="clavel"
              className={({ isActive }) =>
                clsx("xl:ml-8 2xl:ml-0", `${BaseNavLinkStyle}`, {
                  [`${ActiveNavLinkStyle}`]: isActive,
                  [`${InactiveNavLinkStyle}`]: !isActive,
                })
              }
            >
              Clavel
            </NavLink>

            <NavLink
              to="estrange"
              className={({ isActive }) =>
                clsx("xl:ml-8 2xl:ml-0", `${BaseNavLinkStyle}`, {
                  [`${ActiveNavLinkStyle}`]: isActive,
                  [`${InactiveNavLinkStyle}`]: !isActive,
                })
              }
            >
              Estrange Studios
            </NavLink>

            <NavLink
              to="lynq"
              className={({ isActive }) =>
                clsx("xl:ml-8 2xl:ml-0", `${BaseNavLinkStyle}`, {
                  [`${ActiveNavLinkStyle}`]: isActive,
                  [`${InactiveNavLinkStyle}`]: !isActive,
                })
              }
            >
              Lynq Media
            </NavLink>

            <NavLink
              to="peerkada"
              className={({ isActive }) =>
                clsx("xl:ml-8 2xl:ml-0", `${BaseNavLinkStyle}`, {
                  [`${ActiveNavLinkStyle}`]: isActive,
                  [`${InactiveNavLinkStyle}`]: !isActive,
                })
              }
            >
              Peerkada
            </NavLink>

            <NavLink
              to="tolearn"
              className={({ isActive }) =>
                clsx("xl:ml-8 2xl:ml-0", `${BaseNavLinkStyle}`, {
                  [`${ActiveNavLinkStyle}`]: isActive,
                  [`${InactiveNavLinkStyle}`]: !isActive,
                })
              }
            >
              ToLearn
            </NavLink>
          </div>
        </div>
      </div>

      <NavbarPhone navbarVisible={false} />

      <Outlet />

      <CTA />

      <Footer />
    </>
  );
}

export default Projects;
