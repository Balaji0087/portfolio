import { useEffect } from "react";

// Runs the callback on mount and on scroll, at most once per animation frame.
// Pass a stable (module-level or memoised) callback.
export default function useScrollFrame(callback) {
  useEffect(() => {
    let frame = 0;
    const run = () => {
      frame = 0;
      callback();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(run);
    };
    addEventListener("scroll", onScroll, { passive: true });
    run();
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [callback]);
}
