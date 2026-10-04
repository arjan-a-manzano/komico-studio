import { useEffect } from "react";
import { useLocation } from "react-router";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

interface ScrollHandlerProps {
  offset?: number;
}

export default function ScrollHandler({ offset = 0 }: ScrollHandlerProps) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");

      const scrollToElement = () => {
        const element = document.getElementById(id);
        if (element) {
          gsap.to(window, {
            duration: 1.2,
            scrollTo: { y: element, offsetY: offset },
            ease: "power2.inOut",
            overwrite: "auto",
          });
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
  }, [pathname, hash, offset]);

  return null;
}
