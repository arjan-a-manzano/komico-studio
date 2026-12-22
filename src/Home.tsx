import "./index.css";

import NavbarLargeScreen from "./NavbarLargeScreen.tsx";
import NavbarPhone from "./NavbarPhone.tsx";
import Hero from "./Hero.tsx";
import Services from "./Services.tsx";
import OurWork from "./OurWork.tsx";
import BookingSection from "./BookingSection.tsx";
import Contact from "./Contact.tsx";
import Footer from "./Footer.tsx";
import ScrollExtras from "./ScrollExtras.tsx";

function Home() {
  return (
    <>
      <meta
        name="keywords"
        content="graphic design, branding, web design, marketing, tech, design"
      />
      <meta
        name="description"
        content="Komico Studio crafts standout brand identities, digital experiences, and marketing assets designed to scale your business."
      />

      <NavbarLargeScreen></NavbarLargeScreen>
      <NavbarPhone></NavbarPhone>
      <ScrollExtras />

      <main>
        <Hero />
        <Services />
        <OurWork />
        <BookingSection />
        <Contact />
      </main>

      <Footer className="mb-20 md:mb-0" />
    </>
  );
}

export default Home;
