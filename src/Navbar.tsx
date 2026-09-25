import { Link } from "react-router";

// import clsx from "clsx";

function Navbar() {
  return (
    <>
      <header className="fixed top-12 left-1/2 z-50 -translate-x-1/2">
        <Link to="/">
          <img
            className="aspect-3769/988 h-18 w-auto max-w-full"
            src="/assets/Komico_Logos/Komico_Logo_Lockup.webp"
            alt="Komiko Navbar Logo"
            loading="eager"
          ></img>
        </Link>
      </header>
    </>
  );
}

export default Navbar;
