import "./index.css";

import NavbarLargeScreen from "./NavbarLargeScreen.tsx";
import NavbarPhone from "./NavbarPhone.tsx";
import Hero from "./Hero.tsx";
import Services from "./Services.tsx";
import WhoWeWorkWith from "./WhoWeWorkWith.tsx";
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
        content="branding agency, brand identity, social media content, reels, Meta ads, web design, business automation, white label design agency, creative studio Philippines, Australia, United States"
      />
      <meta
        name="description"
        content="Komico Studio is a Philippine creative studio for brands and agencies in Australia, the US and beyond: brand identities, reels, Meta ads, websites and automation, plus white-label creative for agencies."
      />

      <NavbarLargeScreen></NavbarLargeScreen>
      <NavbarPhone></NavbarPhone>
      <ScrollExtras />

      <main>
        <Hero />
        <Services />
        <WhoWeWorkWith />
        <OurWork />
        <BookingSection />
        <Contact />
      </main>

      <Footer className="mb-20 md:mb-0" />
    </>
  );
}

export default Home;
