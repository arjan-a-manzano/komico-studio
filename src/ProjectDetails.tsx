import React from "react";

import "./index.css";

interface DetailsProps extends React.HTMLAttributes<HTMLAllCollection> {
  projectType: string;
  servicesProvided: string;
}

function ProjectDetails({
  projectType,
  servicesProvided,
  className,
}: DetailsProps) {
  return (
    <>
      <div
        className={`border-komico-black bg-komico-yellow flex w-fit max-w-none flex-col items-center justify-center border-4 bg-[url(/assets/Textures/Texture_Content_White-Blue.webp),url(/assets/Textures/Texture_Slanted-Title.webp)] bg-size-[200%_auto] bg-top bg-no-repeat px-4 py-2 bg-blend-darken xl:flex-row ${className}`}
      >
        <div className="prose prose-lg prose-neutral">
          <div className="grid h-full w-full grid-cols-[auto_auto] gap-2 *:mt-2 *:mb-2 *:flex *:h-full *:w-full *:items-center *:leading-none xl:*:mt-0 2xl:grid-cols-[auto_auto_auto_auto] 2xl:*:mb-0">
            <h4 className="justify-end text-right">Project Type:</h4>
            <p className="xl:pr-8">{projectType}</p>
            <h4 className="justify-end text-right">Services Provided:</h4>
            <p>{servicesProvided}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProjectDetails;
