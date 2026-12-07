import { useState, useEffect } from "react";
import "./index.css";
import "./App.css";
import "./frosted-pages.css";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Research from "./components/Research";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Continuum from "./components/Continuum";
import FreightMind from "./components/FreightMind";
import Footer from "./components/Footer";
import { pageFromPath } from "./navigation";

function readLocation(focus = false) {
  return { page: pageFromPath(), hash: window.location.hash, focus };
}

export default function App() {
  const [location, setLocation] = useState(() => readLocation());
  const { page } = location;

  function navigate(destination) {
    const path = destination === "home" ? "/" : destination.startsWith("/") || destination.startsWith("#") ? destination : `/${destination}`;
    window.history.pushState(null, "", path);
    setLocation(readLocation(true));
  }

  useEffect(() => {
    const sync = () => setLocation(readLocation(true));
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      let target = null;
      if (location.hash) {
        try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); }
        catch { /* An invalid fragment must not break the page. */ }
      }
      if (target) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
        target.scrollIntoView({ behavior: "instant", block: "start" });
      } else if (location.focus) {
        const heading = document.querySelector("#main-content h1");
        heading?.setAttribute("tabindex", "-1");
        heading?.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location]);

  const isResearchSub = page.startsWith("research/");
  const basePage = isResearchSub ? "research" : page;
  const immersive = page === "continuum" || page === "freightmind";
  const pages = {
    home: <Hero setPage={navigate} />,
    about: <About setPage={navigate} />,
    projects: <Projects setPage={navigate} />,
    research: <Research initialPaper={isResearchSub ? page.split("/")[1] : null} setPage={navigate} />,
    education: <Education />,
    contact: <Contact />,
    continuum: <Continuum setPage={navigate} />,
    freightmind: <FreightMind setPage={navigate} />,
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      {immersive
        ? <div className="bg-layer" aria-hidden="true"><div className="orb orb-1" /><div className="orb orb-2" /><div className="orb orb-3" /></div>
        : <div className="pb-logo-bg" aria-hidden="true" />}
      <Nav key={page} page={immersive ? "projects" : basePage} setPage={navigate} />
      <div id="main-content" tabIndex={-1} className={immersive ? "project-content" : "page-content"}>
        {pages[basePage] || pages.home}
      </div>
      <Footer setPage={navigate} />
    </>
  );
}
