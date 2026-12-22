import { useEffect } from "react";
import { useLocation } from "react-router";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

interface ScrollHandlerProps {
  offset?: number;
}

export default function ScrollHandler({ offset = 0 }: ScrollHandlerProps) {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");

      /* Images that load mid-scroll move the target, so re-aim on arrival */
      const aim = (element: HTMLElement, duration: number, retries: number) => {
        gsap.to(window, {
          duration,
          scrollTo: { y: element, offsetY: offset, autoKill: true },
          ease: "power2.inOut",
          overwrite: "auto",
          onComplete: () => {
            const drift = element.getBoundingClientRect().top - offset;
            const atBottom =
              window.innerHeight + window.scrollY >=
              document.documentElement.scrollHeight - 2;
            if (retries > 0 && Math.abs(drift) > 20 && !atBottom) {
              aim(element, 0.4, retries - 1);
            }
          },
        });
      };

      const scrollToElement = () => {
        const element = document.getElementById(id);
        if (element) {
          aim(element, 1.2, 4);
          return true;
        }
        return false;
      };

      if (scrollToElement()) return;

      const observer = new MutationObserver(() => {
        if (scrollToElement()) {
          observer.disconnect();
        }
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });

      return () => observer.disconnect();
    } else {
      gsap.to(window, {
        duration: 0.8,
        scrollTo: { y: 0 },
        ease: "power2.inOut",
        overwrite: "auto",
      });
    }
  }, [pathname, hash, key, offset]);

  return null;
}
