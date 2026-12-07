export const VALID_PAGES = ["home", "about", "projects", "research", "education", "contact", "continuum", "freightmind"];
export const VALID_PAPERS = ["agent-state", "orchestrator", "cognitive", "epistemic", "ggib-1", "ggib-2", "ggib-3", "ggib-4", "ggib-5", "ggib-6"];

export function pageFromPath(pathname = window.location.pathname) {
  const path = pathname.replace(/^\//, "").replace(/\/$/, "");
  if (!path) return "home";
  if (VALID_PAGES.includes(path)) return path;
  if (path.startsWith("research/") && VALID_PAPERS.includes(path.slice(9))) return path;
  return "home";
}

// Keep ordinary browser link semantics for new tabs, downloads and modified clicks.
export function followLink(event, setPage, destination) {
  if (!setPage || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  const anchor = event.currentTarget;
  if (anchor?.hasAttribute("download") || (anchor?.target && anchor.target !== "_self")) return;
  event.preventDefault();
  setPage(destination);
}
