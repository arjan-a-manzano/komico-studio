import { Link, NavLink } from "react-router";

import clsx from "clsx";

function NavbarLargeScreen() {
  const mdInactiveNavLinkStyle = "text-floyd-black";
  const mdActiveNavLinkStyle = "text-floyd-blue";

  return (
    <>
      <header className="fixed z-50 hidden h-20 w-full items-end justify-center overflow-visible bg-transparent md:flex">
        <div className="relative flex h-12 w-4/6 max-w-5xl min-w-xl drop-shadow-xl/38">
          <Link to="/">
            <img
              className="absolute -top-3 aspect-559/300 h-18 max-w-full"
              src="/assets/Floyd_Logos/Floyd-Logo_Solid_BW.webp"
              alt="Floyd Escuadra Navbar Logo"
              loading="eager"
            ></img>
          </Link>
          <div className="h-full w-1/12 bg-transparent"></div>
          <div className="bg-floyd-yellow border-floyd-black flex h-full w-11/12 items-center justify-end rounded-r-full border-4 border-solid bg-[url(/assets/Textures/Texture_Content_White-Blue.webp),url(/assets/Textures/Texture_Slanted-Title.webp)] bg-size-[250%_auto,_100%_auto] bg-top bg-no-repeat p-2 bg-blend-darken">
            {/* REFACTOR: use flex and gaps instead of grid for easier adding of links */}
            <nav className="*:font-header *:hover:text-floyd-purple grid h-full w-2/3 grid-cols-3 justify-items-center *:w-fit *:text-center *:text-lg *:transition *:duration-250 *:ease-in-out">
              <NavLink
                className={({ isActive }) =>
                  clsx(`${mdInactiveNavLinkStyle}`, {
                    [`${mdActiveNavLinkStyle}`]: isActive,
                  })
                }
                to="/"
              >
                Home
              </NavLink>
              <Link to="/projects">Projects</Link>
              <NavLink
                className={({ isActive }) =>
                  clsx(`${mdInactiveNavLinkStyle}`, {
                    [`${mdActiveNavLinkStyle}`]: isActive,
                  })
                }
                to="/contact"
              >
                Contact
              </NavLink>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}

export default NavbarLargeScreen;
