import "./index.css";

import { clsx } from "clsx";

import { titleCase } from "title-case";

import Children from "react-children-utilities";
import { isValidElement, type ReactNode } from "react";

interface TitleProps {
  children: React.ReactNode;
  flipped?: boolean;
  bgColor: string;
  longTitle?: boolean;
  transparentBlur?: boolean;
}

function OldSlantedTitle({
  children,
  flipped = false,
  bgColor,
  longTitle = false,
  transparentBlur = false,
}: TitleProps) {
  return (
    <>
      <title>
        {`${titleCase(
          String(
            Children.onlyText(
              // AI: if valid html children contains break line tag, replace with text space
              Children.deepMap(children, (child: ReactNode) =>
                isValidElement(child) && child.type === "br" ? " " : child,
              ),
            ),
          ).toLowerCase(),
        )} | Floyd Escuadra`}
      </title>

      {/* Slanted bar for 1536px+ wide screens */}
      <header className="sticky top-0 z-1 hidden h-56 w-full max-w-[1920px] flex-col items-center justify-start overflow-x-clip 2xl:flex">
        <div
          className={clsx(
            "outline-floyd-black absolute top-5 z-3 h-31.25 w-[110%] bg-[url(/assets/Textures/Texture_Slanted-Title.webp)] bg-size-[75%_auto] bg-top outline-12 before:pointer-events-none before:absolute before:inset-0 before:z-4 before:bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] before:bg-size-[100%_auto] before:bg-top before:bg-no-repeat before:mix-blend-darken",
            {
              "-rotate-6": !flipped,
              "rotate-6": flipped,
              "before:h-[205%] before:-translate-y-30": !transparentBlur,
            },
          )}
        >
          <div
            className={clsx(
              "absolute -top-20 flex h-48 w-fit items-end overflow-y-clip",
              {
                "left-40": !flipped,
                "right-40 text-right": flipped,
              },
            )}
          >
            <h2
              className={clsx(
                "font-header text-floyd-white floyd-text-shadow-floyd-black",
                {
                  "text-8xl leading-20 tracking-normal": !longTitle,
                  "-translate-y-3 text-7xl leading-15 tracking-wide": longTitle,
                },
              )}
            >
              {children}
            </h2>
          </div>
        </div>
        <div
          className={clsx(
            "6xl:h-[12vh] absolute top-[-4.1vh] z-2 h-[30vh] w-full md:h-[20vh] xl:h-[18vh] 2xl:h-[17vh]",
            bgColor,
            {
              "[clip-path:polygon(0_0,100%_0,100%_25%,0_101%)] xl:[clip-path:polygon(0_0,100%_0,100%_25%,0_150%)] 2xl:[clip-path:polygon(0_0,100%_0,100%_25%,0_100%)]":
                !flipped,
              "[clip-path:polygon(0_0,100%_0,100%_101%,0_25%)] xl:[clip-path:polygon(0_0,100%_0,100%_150%,0_25%)] 2xl:[clip-path:polygon(0_0,100%_0,100%_100%,0_25%)]":
                flipped,
              "backdrop-blur-3xl": transparentBlur,
            },
          )}
        ></div>
      </header>

      {/* Slanted bar for smaller screens */}
      <header className="flex h-fit w-full justify-center overflow-x-clip 2xl:hidden">
        <div
          className={clsx(
            "bg-floyd-yellow border-floyd-black z-1 mt-8 mb-24 flex w-[110%] shrink-0 items-center border-y-12 px-12 py-4 sm:px-20 md:px-24 lg:px-28 xl:px-32",
            {
              "-rotate-6": !flipped,
              "rotate-6 justify-end text-right": flipped,
            },
          )}
        >
          <h2 className="font-header text-floyd-white floyd-text-shadow-floyd-black translate-y-2 text-5xl leading-12 sm:text-6xl sm:leading-15">
            {children}
          </h2>
        </div>
      </header>
    </>
  );
}

export default OldSlantedTitle;
