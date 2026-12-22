import Magara from "./projects/Magara";
import Tripie from "./projects/Tripie";
import Clavel from "./projects/Clavel";
import Estrange from "./projects/Estrange";
import Lynq from "./projects/Lynq";
import Peerkada from "./projects/Peerkada";
import ToLearn from "./projects/ToLearn";

export const projects = [
  {
    slug: "magara",
    name: "Magara",
    thumb: "/assets/Magara/Magara_Headline.webp",
    title: "MAGARA",
    Component: Magara,
  },
  {
    slug: "tripie",
    name: "Tripie Travel & Tours",
    thumb: "/assets/Tripie/Tripie_Brand_Bible_5.webp",
    title: (
      <>
        TRIPIE
        <br />
        TRAVEL & TOURS
      </>
    ),
    longTitle: true,
    Component: Tripie,
  },
  {
    slug: "clavel",
    name: "Clavel Media",
    thumb: "/assets/Clavel/Clavel_Main-Banner.webp",
    title: "CLAVEL MEDIA",
    Component: Clavel,
  },
  {
    slug: "estrange",
    name: "Estrange Studios",
    thumb: "/assets/Estrange%20Studios/Estrange_Poster_1.webp",
    title: (
      <>
        ESTRANGE
        <br />
        STUDIOS
      </>
    ),
    longTitle: true,
    Component: Estrange,
  },
  {
    slug: "lynq",
    name: "Lynq Media",
    thumb: "/assets/Lynq/Lynq_Ad-Poster_Offering_1.webp",
    thumbPosition: "50% 38%",
    title: "LYNQ MEDIA",
    Component: Lynq,
  },
  {
    slug: "peerkada",
    name: "Peerkada",
    thumb: "/assets/Peerkada/Peerkada_Website_Home.webp",
    thumbPosition: "50% 0%",
    title: "PEERKADA",
    titleClassName: "absolute",
    Component: Peerkada,
  },
  {
    slug: "tolearn",
    name: "ToLearn",
    thumb: "/assets/ToLearn/Branding/ToLearn_Bible_3.webp",
    title: "TOLEARN",
    Component: ToLearn,
  },
];

