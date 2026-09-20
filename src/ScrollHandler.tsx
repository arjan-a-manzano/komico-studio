import { useEffect } from "react";
import { useLocation } from "react-router";

// AI

interface ScrollHandlerProps {
  offset?: number;
}

export default function ScrollHandler({ offset = 0 }: ScrollHandlerProps) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // 1. If there's a hash, calculate position and apply offset
    if (hash) {
      const id = hash.replace("#", "");

      const scrollToElement = (): boolean => {
        const element = document.getElementById(id);
        if (element) {
          // Get the element's exact position down the page
          const elementPosition =
            element.getBoundingClientRect().top + window.scrollY;
          // Subtract the custom height offset
          const offsetPosition = elementPosition - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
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
    }

    // 2. No hash? Scroll to the absolute top
    else {
      window.scrollTo({
        top: 0,
      });
    }
  }, [pathname, hash, offset]); // Added offset to dependency array

  return null;
}
