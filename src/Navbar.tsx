import { Link } from "react-router";

// import clsx from "clsx";

function Navbar() {
  return (
    <>
      <header className="fixed top-12 left-1/2 z-50 -translate-x-1/2">
        <Link to="/">
          <img
            className="aspect-3957/988 h-18 w-auto max-w-full"
            src="/assets/Komico_Logos/Komico_Logo_Lockup.webp"
            alt="Komiko Navbar Logo"
            loading="eager"
          ></img>
        </Link>

        <img
          className="absolute top-[6px] left-[6px] -z-1 aspect-3957/988 h-18 w-auto max-w-full"
          src="/assets/Komico_Logos/Komico_Logo_Lockup_Shadow.webp"
          alt="Komiko Navbar Logo Shadow"
          loading="eager"
        ></img>
      </header>
    </>
  );
}

export default Navbar;
