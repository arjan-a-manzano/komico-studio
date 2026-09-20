import { useState, useEffect, useRef, type RefObject } from "react";

// AI

// 1. Define our types
interface Size {
  width: number;
  height: number;
}

type SizeCallback = (entry: ResizeObserverEntry) => void;

// 2. Global state (lives outside the component tree)
const observerCallbacks = new WeakMap<Element, SizeCallback>();
let globalObserver: ResizeObserver | null = null;

// 3. Lazy initialization of the observer
function getGlobalObserver(): ResizeObserver {
  if (!globalObserver) {
    globalObserver = new ResizeObserver((entries) => {
      window.requestAnimationFrame(() => {
        for (const entry of entries) {
          // Find the specific callback for the element that just resized
          const callback = observerCallbacks.get(entry.target);
          if (callback) {
            callback(entry);
          }
        }
      });
    });
  }
  return globalObserver;
}

// 4. The TypeScript Hook
export function useElementSize<T extends HTMLElement = HTMLDivElement>(): [
  RefObject<T | null>,
  Size,
] {
  const ref = useRef<T>(null);
  const [size, setSize] = useState<Size>({ width: 0, height: 0 });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = getGlobalObserver();

    // Register this element's specific state-updater function
    observerCallbacks.set(element, (entry) => {
      setSize({
        width: entry.target.getBoundingClientRect().width,
        height: entry.target.getBoundingClientRect().height,
      });
    });

    // Tell the global observer to watch this element
    observer.observe(element);

    // Cleanup phase: Unobserve and remove from the WeakMap
    return () => {
      observer.unobserve(element);
      observerCallbacks.delete(element);
    };
  }, []);

  // "as const" is crucial here so TypeScript infers a tuple [RefObject, Size]
  // instead of an array (RefObject | Size)[]
  return [ref, size] as const;
}
