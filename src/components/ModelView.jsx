import { Suspense } from "react";
import { OrbitControls } from "@react-three/drei";
import Lights from "./Lights";
import Loader from "./Loader";
import Iphone from "./Iphone";

export default function ModelView({ size, item, mobile }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <Lights />
      <OrbitControls makeDefault enableZoom={false} enablePan={false} rotateSpeed={0.4} />
      <Suspense fallback={<Loader />}>
        <Iphone scale={size === "small" ? 15 : 17} item={item} mobile={mobile} />
      </Suspense>
    </>
  );
}
