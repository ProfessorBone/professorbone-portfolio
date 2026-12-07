import { useEffect, useRef } from "react";

// Add keyboard access around preserved research content without editing its artifacts.
export default function HistoricalPaper({ children }) {
  const container = useRef(null);
  useEffect(() => {
    const root = container.current;
    const enhance = () => {
      for (const element of root.querySelectorAll("*")) {
        const style = window.getComputedStyle(element);
        const scrollable = (/auto|scroll/.test(style.overflowX) && element.scrollWidth > element.clientWidth + 1)
          || (/auto|scroll/.test(style.overflowY) && element.scrollHeight > element.clientHeight + 1);
        if (scrollable && !element.hasAttribute("tabindex")) {
          element.tabIndex = 0;
          element.dataset.keyboardScroll = "true";
          element.setAttribute("role", "region");
          element.setAttribute("aria-label", element.querySelector(".paper-code-label, caption")?.textContent || "Scrollable research content");
        } else if (!scrollable && element.dataset.keyboardScroll) {
          element.removeAttribute("tabindex");
          element.removeAttribute("role");
          element.removeAttribute("aria-label");
          delete element.dataset.keyboardScroll;
        }
      }
    };
    enhance();
    const observer = new ResizeObserver(enhance);
    observer.observe(root);
    return () => observer.disconnect();
  }, [children]);
  return <main ref={container}>{children}</main>;
}
