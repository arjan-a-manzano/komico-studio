import React from "react";

import "./index.css";

import clsx from "clsx";

interface DetailsProps extends React.HTMLAttributes<HTMLAllCollection> {
  projectType: string;
  role: string;
  tools: string[];
}

const toolsWithShadowOverrides = ["figma"];

function doesToolHaveShadowOverride(tool: string): boolean {
  return toolsWithShadowOverrides.indexOf(tool) > -1;
}

function ProjectDetails({ projectType, role, tools, className }: DetailsProps) {
  return (
    <>
      <div
        className={`border-floyd-black bg-floyd-yellow flex w-fit max-w-none flex-col items-center justify-center border-4 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp),url(/assets/Textures/Texture_Slanted-Title.webp)] bg-size-[200%_auto] bg-top bg-no-repeat px-4 py-2 bg-blend-darken xl:flex-row ${className}`}
      >
        <div className="prose prose-lg prose-neutral">
          <div className="grid h-full w-full grid-cols-[auto_auto] gap-2 *:mt-2 *:mb-2 *:flex *:h-full *:w-full *:items-center *:leading-none xl:*:mt-0 2xl:grid-cols-[auto_auto_auto_auto] 2xl:*:mb-0">
            <h4 className="justify-end text-right">Project Type:</h4>
            <p className="xl:mr-8">{projectType}</p>
            <h4 className="justify-end text-right">Role:</h4>
            <p className="xl:mr-8">{role}</p>
          </div>
        </div>

        <div className="mt-4 mb-1 flex h-full w-fit flex-row items-center gap-2 *:h-9 *:w-auto xl:mt-0 xl:mb-0">
          {tools.map((tool: string, key: number) => (
            <img
              key={key}
              src={`/assets/${tool}.png`}
              className={clsx("aspect-square", {
                "floyd-drop-shadow-floyd-black":
                  !doesToolHaveShadowOverride(tool),
                "drop-shadow-[calc(1em/6)_calc(1em/6)_var(--color-floyd-black)]":
                  doesToolHaveShadowOverride(tool),
              })}
              loading="eager"
              alt={`${tool} logo`}
            ></img>
          ))}
        </div>
      </div>
    </>
  );
}

export default ProjectDetails;
