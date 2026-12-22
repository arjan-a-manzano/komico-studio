import {
  HouseIcon,
  BriefcaseIcon,
  PaperPlaneTiltIcon,
  CalendarCheckIcon,
} from "@phosphor-icons/react";

import { Link, useLocation } from "react-router";

import clsx from "clsx";

interface NavbarPhoneProps {
  navbarVisible?: boolean;
}

function NavbarPhone({ navbarVisible = true }: NavbarPhoneProps) {
  const { pathname, hash } = useLocation();
  const isHomeActive = pathname === "/" && (!hash || hash === "#");
  const isProjectsActive = pathname.startsWith("/projects");
  const isContactActive = pathname === "/" && hash === "#contacts";

  const isBookActive = pathname === "/" && hash === "#book";

  const mobileActiveNavIconStyle = "fill-komico-blue stroke-65 mb-2";
  const mobileInactiveNavIconStyle = "fill-komico-white stroke-50 mb-1";
  const mobileBaseNavIconStyle =
    "komico-drop-shadow-komico-black komico-svg-stroke-color-komico-black overflow-visible";
  const mobileBaseNavLabelStyle = "text-lg";
  const mobileInactiveNavLabelStyle = "text-komico-black";
  const mobileActiveNavLabelStyle = "text-komico-blue font-extrabold";

  return (
    <>
      {navbarVisible && (
        <header className="fixed top-4 left-1/2 z-50 -translate-x-1/2 md:hidden">
          <Link to="/">
            <img
              className="aspect-2378/3087 h-20 w-auto max-w-none drop-shadow-xl/38"
              src="/assets/Komico_Logos/Komico_Logo_Stacked_Stroke.webp"
              alt="Komico Studio Navbar Logo"
              loading="eager"
            ></img>
          </Link>
        </header>
      )}

      <div className="bg-komico-yellow border-komico-black fixed bottom-0 z-50 flex h-20 w-screen items-end justify-center overflow-y-visible border-t-12 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp),url(/assets/Textures/Texture_Slanted-Title.webp)] bg-size-[250%_auto] bg-top bg-no-repeat bg-blend-darken md:hidden">
        <nav className="grid h-fit w-full max-w-107.5 grid-cols-4 items-end overflow-y-visible p-2 [&>*>*]:flex [&>*>*]:h-1 [&>*>*]:w-full [&>*>*]:flex-col [&>*>*]:items-center [&>*>*]:justify-end">
          <Link to="/">
            <div>
              <HouseIcon
                size={isHomeActive ? 60 : 52}
                weight="fill"
                className={clsx(`${mobileBaseNavIconStyle}`, {
                  [`${mobileActiveNavIconStyle}`]: isHomeActive,
                  [`${mobileInactiveNavIconStyle}`]: !isHomeActive,
                })}
              />
              <p
                className={clsx(`${mobileBaseNavLabelStyle}`, {
                  [`${mobileActiveNavLabelStyle}`]: isHomeActive,
                  [`${mobileInactiveNavLabelStyle}`]: !isHomeActive,
                })}
              >
                Home
              </p>
            </div>
          </Link>

          <Link to="/projects">
            <div>
              <BriefcaseIcon
                size={isProjectsActive ? 60 : 52}
                weight="fill"
                className={clsx(`${mobileBaseNavIconStyle}`, {
                  [`${mobileActiveNavIconStyle}`]: isProjectsActive,
                  [`${mobileInactiveNavIconStyle}`]: !isProjectsActive,
                })}
              />
              <p
                className={clsx(`${mobileBaseNavLabelStyle}`, {
                  [`${mobileActiveNavLabelStyle}`]: isProjectsActive,
                  [`${mobileInactiveNavLabelStyle}`]: !isProjectsActive,
                })}
              >
                Projects
              </p>
            </div>
          </Link>

          <Link to="/#book">
            <div>
              <CalendarCheckIcon
                size={isBookActive ? 60 : 52}
                weight="fill"
                className={clsx(`${mobileBaseNavIconStyle}`, {
                  [`${mobileActiveNavIconStyle}`]: isBookActive,
                  [`${mobileInactiveNavIconStyle}`]: !isBookActive,
                })}
              />
              <p
                className={clsx(`${mobileBaseNavLabelStyle}`, {
                  [`${mobileActiveNavLabelStyle}`]: isBookActive,
                  [`${mobileInactiveNavLabelStyle}`]: !isBookActive,
                })}
              >
                Book
              </p>
            </div>
          </Link>

          <Link to="/#contacts">
            <div>
              <PaperPlaneTiltIcon
                size={isContactActive ? 52 : 44}
                weight="fill"
                className={clsx(`${mobileBaseNavIconStyle}`, {
                  [`${mobileActiveNavIconStyle}`]: isContactActive,
                  [`${mobileInactiveNavIconStyle}`]: !isContactActive,
                })}
              />
              <p
                className={clsx(`${mobileBaseNavLabelStyle}`, {
                  [`${mobileActiveNavLabelStyle}`]: isContactActive,
                  [`${mobileInactiveNavLabelStyle}`]: !isContactActive,
                })}
              >
                Contact
              </p>
            </div>
          </Link>
        </nav>
      </div>
    </>
  );
}

export default NavbarPhone;
