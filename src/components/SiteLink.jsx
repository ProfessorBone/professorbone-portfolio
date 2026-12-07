import { followLink } from "../navigation";

export default function SiteLink({ to, setPage, children, ...props }) {
  const href = to === "home" ? "/" : to.startsWith("/") || to.startsWith("#") ? to : `/${to}`;
  return <a {...props} href={href} onClick={(event) => followLink(event, setPage, to)}>{children}</a>;
}
