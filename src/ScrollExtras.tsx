import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { CalendarCheckIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

/* Scroll progress bar, plus a floating booking button (tablet and desktop) */
function ScrollExtras() {
  const barRef = useRef<HTMLDivElement>(null);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (barRef.current) barRef.current.style.scale = `${progress} 1`;

      /* Hidden over the hero and over the booking calendar itself */
      const booking = document.getElementById("book")?.getBoundingClientRect();
      const atBooking =
        !!booking && booking.top < window.innerHeight && booking.bottom > 0;
      setShowButton(window.scrollY > window.innerHeight * 0.8 && !atBooking);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div
        ref={barRef}
        className="bg-komico-pink fixed top-0 left-0 z-60 h-1.5 w-full origin-left"
        style={{ scale: "0 1" }}
      />
      <Link
        to="/#book"
        tabIndex={showButton ? 0 : -1}
        className={cn(
          "font-header bg-komico-pink border-komico-black fixed right-6 bottom-6 z-50 hidden items-center gap-2 rounded-full border-4 px-6 py-3 text-lg shadow-[4px_4px_0_var(--color-komico-black)] transition duration-300 hover:scale-105 md:flex",
          !showButton && "pointer-events-none translate-y-32 opacity-0",
        )}
      >
        <CalendarCheckIcon weight="fill" size={26} className="wiggle" />
        Book a Meeting
      </Link>
    </>
  );
}

export default ScrollExtras;
