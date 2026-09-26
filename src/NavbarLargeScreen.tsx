import { Link, NavLink } from "react-router";

import clsx from "clsx";

function NavbarLargeScreen() {
  const mdInactiveNavLinkStyle = "text-floyd-blue";
  // const mdActiveNavLinkStyle = "text-floyd-blue";

  return (
    <>
      <header className="fixed z-50 hidden h-24 w-full items-end justify-center overflow-visible bg-transparent md:flex">
        <div className="max-w-8xl relative flex h-12 w-4/6 min-w-xl drop-shadow-xl/38">
          <Link to="/">
            <img
              className="absolute -top-6 left-6 aspect-2378/3087 h-24 max-w-full"
              src="/assets/Komico_Logos/Komico_Logo_Stacked_Stroke.webp"
              alt="Floyd Escuadra Navbar Logo"
              loading="eager"
            ></img>
          </Link>
          <div className="bg-floyd-yellow border-floyd-black flex h-full w-full items-center justify-end rounded-full border-4 border-solid bg-[url(/assets/Textures/Texture_Content_White-Blue.webp),url(/assets/Textures/Texture_Slanted-Title.webp)] bg-size-[250%_auto,_100%_auto] bg-top bg-no-repeat p-2 bg-blend-darken">
            {/* REFACTOR: use flex and gaps instead of grid for easier adding of links */}
            <nav className="*:font-header *:hover:text-floyd-purple mr-8 flex h-full w-fit justify-end gap-12 *:w-fit *:text-center *:text-lg *:transition *:duration-250 *:ease-in-out">
              <NavLink className={"text-floyd-black"} to="/">
                Home
              </NavLink>
              <Link className={"text-floyd-black"} to="/">
                Magara
              </Link>
              <Link className={"text-floyd-black"} to="/">
                Tripie
              </Link>
              <Link className={"text-floyd-black"} to="/">
                Clavel
              </Link>
              <Link className={"text-floyd-black"} to="/">
                Estrange
              </Link>
              <Link className={"text-floyd-black"} to="/">
                Lynq
              </Link>
              <Link className={"text-floyd-black"} to="/">
                Peerkada
              </Link>
              <Link className={"text-floyd-black"} to="/">
                ToLearn
              </Link>
              <Link className={"text-floyd-black"} to="/contact">
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}

export default NavbarLargeScreen;
