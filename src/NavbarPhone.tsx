import {
  HouseIcon,
  BriefcaseIcon,
  PaperPlaneTiltIcon,
} from "@phosphor-icons/react";

import { Link, NavLink } from "react-router";

import clsx from "clsx";

interface NavbarPhoneProps {
  navbarVisible?: boolean;
}

function NavbarPhone({ navbarVisible = true }: NavbarPhoneProps) {
  const mobileActiveNavIconStyle = "fill-floyd-blue stroke-65 mb-2";
  const mobileInactiveNavIconStyle = "fill-floyd-white stroke-50 mb-1";
  const mobileBaseNavIconStyle =
    "floyd-drop-shadow-floyd-black floyd-svg-stroke-color-floyd-black overflow-visible";
  const mobileBaseNavLabelStyle = "text-lg";
  const mobileInactiveNavLabelStyle = "text-floyd-black";
  const mobileActiveNavLabelStyle = "text-floyd-blue font-extrabold";

  return (
    <>
      {navbarVisible && (
        <header>
          <Link to="/">
            <img
              className="fixed top-4 left-1/2 z-50 aspect-559/300 h-16 max-w-full -translate-x-1/2 drop-shadow-xl/38 md:hidden"
              src="/assets/Floyd_Logos/Floyd-Logo_Solid_BW.webp"
              alt="Floyd Escuadra Navbar Logo"
              loading="eager"
            ></img>
          </Link>
        </header>
      )}

      <div className="bg-floyd-yellow border-floyd-black fixed bottom-0 z-50 flex h-20 w-screen items-end justify-center overflow-y-visible border-t-12 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp),url(/assets/Textures/Texture_Slanted-Title.webp)] bg-size-[250%_auto] bg-top bg-no-repeat bg-blend-darken md:hidden">
        <nav className="grid h-fit w-full max-w-107.5 grid-cols-3 items-end overflow-y-visible p-2 [&>*>*]:flex [&>*>*]:h-1 [&>*>*]:w-full [&>*>*]:flex-col [&>*>*]:items-center [&>*>*]:justify-end">
          <NavLink to="/">
            {({ isActive }) => (
              <div>
                <HouseIcon
                  size={isActive ? 60 : 52}
                  weight="fill"
                  className={clsx(`${mobileBaseNavIconStyle}`, {
                    [`${mobileActiveNavIconStyle}`]: isActive,
                    [`${mobileInactiveNavIconStyle}`]: !isActive,
                  })}
                />
                <p
                  className={clsx(`${mobileBaseNavLabelStyle}`, {
                    [`${mobileActiveNavLabelStyle}`]: isActive,
                    [`${mobileInactiveNavLabelStyle}`]: !isActive,
                  })}
                >
                  Home
                </p>
              </div>
            )}
          </NavLink>

          <NavLink to="/projects">
            {({ isActive }) => (
              <div>
                <BriefcaseIcon
                  size={isActive ? 60 : 52}
                  weight="fill"
                  className={clsx(`${mobileBaseNavIconStyle}`, {
                    [`${mobileActiveNavIconStyle}`]: isActive,
                    [`${mobileInactiveNavIconStyle}`]: !isActive,
                  })}
                />
                <p
                  className={clsx(`${mobileBaseNavLabelStyle}`, {
                    [`${mobileActiveNavLabelStyle}`]: isActive,
                    [`${mobileInactiveNavLabelStyle}`]: !isActive,
                  })}
                >
                  Portfolio
                </p>
              </div>
            )}
          </NavLink>

          <NavLink to="/contact">
            {({ isActive }) => (
              <div>
                <PaperPlaneTiltIcon
                  size={isActive ? 52 : 44}
                  weight="fill"
                  className={clsx(`${mobileBaseNavIconStyle}`, {
                    [`${mobileActiveNavIconStyle}`]: isActive,
                    [`${mobileInactiveNavIconStyle}`]: !isActive,
                  })}
                />
                <p
                  className={clsx(`${mobileBaseNavLabelStyle}`, {
                    [`${mobileActiveNavLabelStyle}`]: isActive,
                    [`${mobileInactiveNavLabelStyle}`]: !isActive,
                  })}
                >
                  Contact
                </p>
              </div>
            )}
          </NavLink>
        </nav>
      </div>
    </>
  );
}

export default NavbarPhone;
