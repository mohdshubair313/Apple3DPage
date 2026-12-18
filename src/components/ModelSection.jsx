import { Component, Suspense, lazy, useEffect, useState } from "react";
import { heroPoster } from "../utils";
import { useReducedMotion, useVisible } from "../utils/useMedia";

const Model = lazy(() => import("./Model"));

function DevicePicture() {
  return <img className="w-full" src={heroPoster} loading="lazy" alt="iPhone 15 Pro in titanium" />;
}

class ModelFallback extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? <DevicePicture /> : this.props.children;
  }
}

export default function ModelSection() {
  const [device, visible] = useVisible();
  const reduced = useReducedMotion();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (visible && !reduced) setLoaded(true);
  }, [visible, reduced]);

  return (
    <section className="common-padding">
      <div className="screen-max-width">
        <h1 className="text-gray lg:text-6xl md:text-5xl text-3xl font-medium">
          Take a closer look.
        </h1>
        <div ref={device} id="device" className="mt-5 min-h-[75vh] md:min-h-[90vh] flex-center flex-col">
          {loaded ? (
            <ModelFallback>
              <Suspense fallback={<p role="status">Loading 3D view…</p>}>
                <Model visible={visible} />
              </Suspense>
            </ModelFallback>
          ) : visible && (
            <>
              <DevicePicture />
              <button className="btn" onClick={() => setLoaded(true)}>View in 3D</button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
