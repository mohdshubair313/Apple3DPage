import { useEffect, useRef, useState } from "react";
import { clip } from "../utils";
import { useMobile, useReducedMotion, useVisible } from "../utils/useMedia";

export default function VisibleVideo({ name, className }) {
  const [container, visible] = useVisible();
  const video = useRef(null);
  const mobile = useMobile();
  const reduced = useReducedMotion();
  const { src, poster } = clip(name, mobile);
  const [started, setStarted] = useState(false);
  const [manual, setManual] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (visible && !reduced) setStarted(true);
  }, [visible, reduced]);

  useEffect(() => {
    const player = video.current;
    if (!started || !player || manual) return;
    if (!visible || reduced || player.ended) {
      player.pause();
      return;
    }
    let cancelled = false;
    player.play().catch(() => {
      if (!cancelled) setManual(true);
    });
    return () => {
      cancelled = true;
      player.pause();
    };
  }, [visible, reduced, started, src, manual]);

  useEffect(() => {
    if (!visible) video.current?.pause();
  }, [visible]);

  function retry() {
    const player = video.current;
    setStarted(true);
    setFailed(false);
    setManual(true);
    player.src = src;
    player.play().catch(() => setManual(true));
  }

  return (
    <div ref={container} className={className}>
      <video
        ref={video}
        src={started ? src : undefined}
        poster={visible || started ? poster : undefined}
        muted
        playsInline
        controls={manual}
        preload="none"
        className="h-full w-full object-cover"
        onError={() => setFailed(true)}
      />
      {visible && (failed || (reduced && !started)) && (
        <button className="absolute inset-0 m-auto h-fit w-fit btn" onClick={retry}>
          {failed ? "Retry video" : "Play video"}
        </button>
      )}
    </div>
  );
}
