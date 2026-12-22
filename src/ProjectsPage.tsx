import { useEffect } from "react";
import { Link, useParams } from "react-router";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./index.css";

import NavbarLargeScreen from "./NavbarLargeScreen";
import NavbarPhone from "./NavbarPhone";
import Footer from "./Footer";
import ScrollExtras from "./ScrollExtras";
import SlantedTitle from "./SlantedTitle";
import ProjectGrid from "./ProjectGrid";
import { projects } from "./projects";

function ProjectsPage() {
  const { slug } = useParams();
  /* /projects, or an unknown name, shows the first project */
  const active = Math.max(
    0,
    projects.findIndex((item) => item.slug === slug),
  );
  const project = projects[active];
  const next = projects[(active + 1) % projects.length];
  const { Component } = project;

  /* Page height changes with the project, so scroll animations must re-measure */
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [active]);

  return (
    <>
      <title>Projects | Komico Studio</title>

      <NavbarLargeScreen />
      <NavbarPhone />
      <ScrollExtras />

      <main className="bg-komico-white bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top">
        <div className="mx-auto max-w-6xl px-6 pt-36 pb-10">
          <h1 className="font-header text-komico-pink komico-text-shadow-komico-black text-center text-5xl md:text-6xl">
            Projects
          </h1>
          <ProjectGrid activeSlug={project.slug} />
        </div>

        <div
          id="case"
          key={project.slug}
          className="project-enter mx-auto w-full max-w-480 overflow-clip"
        >
          <SlantedTitle
            flipped={active % 2 === 1}
            longTitle={project.longTitle}
            className={project.titleClassName}
          >
            {project.title}
          </SlantedTitle>
          <Component />
        </div>

        <div className="bg-komico-blue flex flex-wrap justify-center gap-4 p-6">
          <Link
            to={`/projects/${next.slug}#case`}
            className="group font-header bg-komico-yellow border-komico-black flex items-center gap-3 rounded-full border-4 px-6 py-3 text-lg transition hover:scale-105"
          >
            Next project: {next.name}
            <ArrowRightIcon
              weight="bold"
              className="transition group-hover:translate-x-2"
            />
          </Link>
          <Link
            to="/#book"
            className="font-header bg-komico-pink border-komico-black rounded-full border-4 px-6 py-3 text-lg transition hover:scale-105"
          >
            Book a Meeting
          </Link>
        </div>
      </main>

      <Footer className="mb-20 md:mb-0" />
    </>
  );
}

export default ProjectsPage;
