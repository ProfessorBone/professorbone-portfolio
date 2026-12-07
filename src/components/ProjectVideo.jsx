import { useEffect, useRef, useState } from "react";

export default function ProjectVideo({ name, prefix, src }) {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (preference.matches) video.current?.pause();
      else video.current?.play().catch(() => {});
    };
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  return <>
    <video ref={video} className={`${prefix}-hero-video`} muted loop playsInline aria-hidden="true" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
      <source src={src} type="video/mp4" />
    </video>
    <button type="button" className="video-toggle" aria-label={`${playing ? "Pause" : "Play"} ${name} background video`} onClick={() => {
      if (playing) video.current?.pause();
      else video.current?.play().catch(() => {});
    }}>{playing ? "Pause video" : "Play video"}</button>
  </>;
}
