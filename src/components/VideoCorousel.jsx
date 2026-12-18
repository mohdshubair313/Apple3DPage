import { useEffect, useRef, useState } from "react";
import { highlightSlides } from "../constants";
import { clip, pauseImg, playImg, replayImg } from "../utils";
import { useMobile, useReducedMotion, useVisible } from "../utils/useMedia";

export default function VideoCorousel() {
  const [container, visible] = useVisible();
  const mobile = useMobile();
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(!reduced);
  const [ended, setEnded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [retry, setRetry] = useState(0);
  const current = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (visible && playing) setStarted(true);
  }, [visible, playing]);

  useEffect(() => {
    const player = current.current;
    if (!started || !visible || !playing || failed) return;
    let cancelled = false;
    // The browser waits for this clip alone to be playable.
    player.play().catch(() => {
      if (!cancelled) setPlaying(false);
    });
    return () => {
      cancelled = true;
      player.pause();
    };
  }, [active, visible, playing, failed, started, mobile, retry]);

  function select(index) {
    setEnded(false);
    setFailed(false);
    setPlaying(true);
    setProgress(0);
    if (index === active) current.current.currentTime = 0;
    setActive(index);
  }

  function advance() {
    if (active < highlightSlides.length - 1) {
      select(active + 1);
    } else {
      setEnded(true);
      setPlaying(false);
    }
  }

  function toggle() {
    if (failed) {
      setRetry(count => count + 1);
      setFailed(false);
      setPlaying(true);
    } else if (ended) {
      select(0);
    } else {
      setPlaying(!playing);
    }
  }

  // Fetch only metadata for the next slide near the end of playback.
  const warmNext = visible && playing && progress > 0.75 && !navigator.connection?.saveData;
  const action = failed ? "Retry" : ended ? "Replay" : playing ? "Pause" : "Play";
  const icon = failed || ended ? replayImg : playing ? pauseImg : playImg;
  return (
    <>
      <div className="flex items-center" ref={container}>
        {highlightSlides.map((slide, index) => {
          const selected = index === active;
          const attach = selected ? started : warmNext && index === active + 1;
          const { src, poster } = clip(slide.video, mobile);
          return (
            <div
              key={slide.id}
              className="sm:pr-20 pr-10 shrink-0 motion-safe:transition-transform duration-700"
              style={{ transform: `translateX(${-100 * active}%)` }}
            >
              <div className="video-carousel_container">
                <div className="w-full h-full flex-center rounded-3xl overflow-hidden bg-black">
                  <video
                    key={src + retry}
                    ref={selected ? current : undefined}
                    playsInline
                    muted
                    preload={attach && !selected ? "metadata" : "none"}
                    poster={visible || started ? poster : undefined}
                    src={attach ? src : undefined}
                    onEnded={selected ? advance : undefined}
                    onTimeUpdate={selected ? ({ currentTarget: video }) => {
                      if (video.duration) setProgress(video.currentTime / video.duration);
                    } : undefined}
                    onError={selected ? () => {
                      setPlaying(false);
                      setFailed(true);
                    } : undefined}
                    className={slide.id === 2 ? "sm:translate-x-44" : undefined}
                  />
                </div>
                <div className="absolute top-12 left-[5%] z-10">
                  {slide.textLists.map(line => (
                    <p key={line} className="md:text-2xl text-xl font-medium">{line}</p>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="relative flex-center mt-10">
        <div className="flex-center py-3 px-5 bg-gray-300 rounded-full">
          {highlightSlides.map(({ id }, index) => (
            <button
              key={id}
              className="p-2"
              aria-label={`Highlight ${id}`}
              aria-pressed={index === active}
              onClick={() => select(index)}
            >
              <span className={`block h-3 rounded-full bg-gray-200 ${index === active ? "w-12" : "w-3"}`}>
                {index === active && (
                  <span className="block bg-white h-full rounded-full" style={{ width: progress * 100 + "%" }} />
                )}
              </span>
            </button>
          ))}
        </div>
        <button className="control-btn" onClick={toggle} aria-label={action + " highlights"}>
          <img src={icon} alt="" />
          {failed && <span className="ml-2">Retry</span>}
        </button>
      </div>
    </>
  );
}
