import { Link } from "react-router";

import { cn } from "./lib/utils";
import { buttonVariants } from "./components/ui/button";

function NavbarLargeScreen() {
  return (
    <>
      <header className="fixed z-50 hidden h-24 w-full items-end justify-center overflow-visible bg-transparent md:flex">
        <div className="max-w-8xl relative flex h-13 w-4/6 min-w-xl drop-shadow-xl/38">
          <Link to="/">
            <img
              className="absolute -top-6 left-6 aspect-2378/3087 h-24 max-w-full"
              src="/assets/Komico_Logos/Komico_Logo_Stacked_Stroke.webp"
              alt="Komico Studio Navbar Logo"
              loading="eager"
            ></img>
          </Link>
          <div className="bg-komico-yellow border-komico-black flex h-full w-full items-center justify-end rounded-full border-4 border-solid bg-[url(/assets/Textures/Texture_Content_White-Blue.webp),url(/assets/Textures/Texture_Slanted-Title.webp)] bg-size-[250%_auto,100%_auto] bg-top bg-no-repeat p-2 bg-blend-darken">
            <nav className="mr-8 flex h-full w-fit items-center justify-end gap-16">
              <div className="*:font-header *:hover:text-komico-purple flex h-full w-fit items-center gap-16 *:w-fit *:translate-y-0.75 *:text-center *:text-lg *:transition *:duration-250 *:ease-in-out">
                <Link className={"text-komico-black"} to="/">
                  Home
                </Link>

                <Link className={"text-komico-black"} to="/#magara">
                  Projects
                </Link>

                <Link className={"text-komico-black -mr-2"} to="/#contacts">
                  Contacts
                </Link>
              </div>

              <Link
                to="https://cal.com/komicostudio/30min"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "bg-komico-blue font-header border-komico-black hover:border-komico-blue hover:bg-komico-yellow hover:text-komico-blue text-komico-yellow rounded-full border-4 px-4 text-lg transition duration-250 ease-in-out",
                )}
              >
                <span className="translate-y-0.5">Book a Consultation</span>
              </Link>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}

export default NavbarLargeScreen;
