import { Link } from "react-router";
import { cn } from "@/lib/utils";

import Reveal from "./Reveal";
import { projects } from "./projects";

/* Project thumbnails, shared by the home page and the Projects page */
function ProjectGrid({ activeSlug }: { activeSlug?: string }) {
  return (
    <ul className="mt-10 flex flex-wrap justify-center gap-4">
      {projects.map(({ slug, name, thumb, thumbPosition }, index) => (
        <li
          key={slug}
          className="w-[calc(50%-0.5rem)] sm:w-48 lg:w-[calc(25%-0.75rem)]"
        >
          <Reveal delay={index * 70}>
            <Link
              to={`/projects/${slug}#case`}
              aria-current={slug === activeSlug ? "page" : undefined}
              className={cn(
                "group border-komico-black bg-komico-white block overflow-hidden rounded-2xl border-4 transition duration-250 hover:-translate-y-1.5 hover:rotate-1",
                slug === activeSlug &&
                  "bg-komico-yellow -translate-y-1.5 shadow-[6px_6px_0_var(--color-komico-black)]",
              )}
            >
              <span className="block aspect-video overflow-hidden">
                <img
                  src={thumb}
                  style={{ objectPosition: thumbPosition }}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </span>
              <span className="font-header border-komico-black block border-t-4 px-3 py-2 text-center">
                {name}
              </span>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export default ProjectGrid;
