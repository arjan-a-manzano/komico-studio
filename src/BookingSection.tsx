import {
  CalendarCheckIcon,
  ChatsCircleIcon,
  RocketLaunchIcon,
  ArrowUpRightIcon,
} from "@phosphor-icons/react";

import Reveal from "./Reveal";
import { BOOKING_URL } from "./booking";

const steps = [
  {
    title: "Pick a time",
    text: "Choose a 30-minute slot. Times show in your own time zone.",
    Icon: CalendarCheckIcon,
  },
  {
    title: "Tell us your goals",
    text: "Walk us through your brand, or your agency's clients, and where you want to go.",
    Icon: ChatsCircleIcon,
  },
  {
    title: "Plan the next move",
    text: "We scope exactly what you need and send a tailored proposal.",
    Icon: RocketLaunchIcon,
  },
];

function BookingSection() {
  return (
    <section
      id="book"
      className="flex justify-center bg-[url(/assets/Textures/Texture_Content_Black.webp)] bg-size-[100%_auto] bg-top px-4 py-20 md:px-6"
    >
      <div className="w-full max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-header text-komico-blue komico-text-shadow-komico-yellow text-4xl md:text-6xl">
            Stop Scrolling & Start Scaling
          </h2>
          <p className="text-komico-white mt-6 text-lg">
            Whether you're a brand ready to grow or an agency that needs extra
            hands, book a free 30-minute call and let's build something loud.
          </p>
        </Reveal>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map(({ title, text, Icon }, index) => (
            <li key={title}>
              <Reveal delay={index * 150} className="h-full">
                <div className="bg-komico-yellow border-komico-black h-full rounded-2xl border-8 p-5">
                  <div className="flex items-center justify-between">
                    <Icon weight="fill" size={48} className="text-komico-pink" />
                    <span className="font-header text-komico-white komico-text-shadow-komico-black text-5xl">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="font-header mt-4 text-2xl">{title}</h3>
                  <p className="mt-2">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal from="pop" className="mt-12">
          <div className="border-komico-black bg-komico-white overflow-hidden rounded-2xl border-8 shadow-[8px_8px_0_var(--color-komico-pink)]">
            <iframe
              src={`${BOOKING_URL}?embed=true&theme=light`}
              title="Book a 30-minute meeting with Komico Studio"
              loading="lazy"
              className="block h-[44rem] w-full"
            />
          </div>
        </Reveal>

        <p className="text-komico-white mt-8 text-center">
          Calendar not loading?{" "}
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-komico-yellow inline-flex items-center gap-1 font-bold underline"
          >
            Open it in a new tab
            <ArrowUpRightIcon weight="bold" />
          </a>
        </p>
      </div>
    </section>
  );
}

export default BookingSection;
