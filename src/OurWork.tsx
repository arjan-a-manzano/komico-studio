import Reveal from "./Reveal";
import ProjectGrid from "./ProjectGrid";

function OurWork() {
  return (
    <section
      id="work"
      className="bg-komico-white bg-[url(/assets/Textures/Texture_Content_White-Blue.webp)] bg-size-[100%_auto] bg-top"
    >
      <div className="mx-auto max-w-6xl px-6 py-20">
        <Reveal className="text-center">
          <h2 className="font-header text-komico-pink komico-text-shadow-komico-black text-5xl md:text-6xl">
            Our Work
          </h2>
          <p className="mt-4 text-lg">Pick a project to see the story.</p>
        </Reveal>
        <ProjectGrid />
      </div>
    </section>
  );
}

export default OurWork;
