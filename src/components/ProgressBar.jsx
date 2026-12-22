import { useCallback, useRef } from "react";
import useScrollFrame from "../hooks/useScrollFrame";

export default function ProgressBar() {
  const bar = useRef(null);

  useScrollFrame(useCallback(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  }, []));

  return (
    <div className="progress" aria-hidden="true"><span id="progress" ref={bar}></span></div>
  );
}
