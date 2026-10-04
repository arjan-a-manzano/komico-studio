import "./index.css";

import { clsx } from "clsx";

interface SlantedTitleProps {
  children: React.ReactNode;
  flipped?: boolean;
  longTitle?: boolean;
  className?: string;
}

function SlantedTitle({
  children,
  flipped = false,
  longTitle = false,
  className = "",
}: SlantedTitleProps) {
  return (
    <>
      <header
        className={`hidden h-fit w-full justify-center overflow-x-clip 2xl:flex ${className}`}
      >
        <div
          className={clsx(
            "outline-komico-black relative top-5 z-3 mb-28 h-31.25 max-w-none min-w-[105%] bg-[url(/assets/Textures/Texture_Slanted-Title.webp)] bg-size-[75%_auto] bg-top outline-12 before:pointer-events-none before:absolute before:inset-0 before:z-4 before:bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] before:bg-size-[100%_auto] before:bg-top before:bg-no-repeat before:mix-blend-darken",
            {
              "-rotate-6": !flipped,
              "rotate-6": flipped,
            },
          )}
        >
          <div className="relative flex h-full w-full items-center">
            <h2
              className={clsx(
                "font-header text-komico-white komico-text-shadow-komico-black absolute mt-0 mb-0 tracking-wide",
                {
                  "left-28": !flipped,
                  "right-28 text-right": flipped,
                  "translate-y-2 text-8xl leading-20": !longTitle,
                  "-translate-y-3 text-7xl leading-15": longTitle,
                },
              )}
            >
              {children}
            </h2>
          </div>
        </div>
      </header>

      {/* Slanted bar for smaller screens */}
      <header className="flex h-fit w-full justify-center overflow-x-clip 2xl:hidden">
        <div
          className={clsx(
            "bg-komico-yellow border-komico-black z-1 mt-8 mb-24 flex w-[110%] shrink-0 items-center border-y-12 bg-[url(/assets/Textures/Texture_Slanted-Title.webp)] bg-size-[75%_auto] px-12 py-4 before:pointer-events-none before:absolute before:inset-0 before:z-4 before:bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] before:bg-size-[100%_auto] before:bg-top before:bg-no-repeat before:mix-blend-darken sm:px-20 md:px-24 lg:px-28 xl:px-32",
            {
              "-rotate-6": !flipped,
              "rotate-6 justify-end text-right": flipped,
            },
          )}
        >
          <h2 className="font-header text-komico-white komico-text-shadow-komico-black translate-y-2 text-5xl leading-12 sm:text-6xl sm:leading-15">
            {children}
          </h2>
        </div>
      </header>
    </>
  );
}

export default SlantedTitle;
