import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { models, sizes } from "../constants";
import { useMobile } from "../utils/useMedia";
import ModelView from "./ModelView";

export default function Model({ visible }) {
  const [size, setSize] = useState("small");
  const [model, setModel] = useState(models[0]);
  const mobile = useMobile();

  return (
    <>
      <div className="w-full h-[75vh] md:h-[90vh] overflow-hidden relative">
        <Canvas
          dpr={[1, mobile ? 1.25 : 2]}
          frameloop={visible ? "demand" : "never"}
          camera={{ position: [0, 0, 4], fov: 75 }}
        >
          <ModelView item={model} size={size} mobile={mobile} />
        </Canvas>
      </div>

      <p className="text-sm font-light text-center mb-5">{model.title}</p>
      <div className="flex-center">
        <div className="color-container">
          {models.map(item => (
            <button
              key={item.id}
              className="w-6 h-6 rounded-full mx-2 cursor-pointer aria-pressed:ring-2 ring-white ring-offset-2 ring-offset-black"
              style={{ backgroundColor: item.color[0] }}
              onClick={() => setModel(item)}
              aria-label={item.title}
              aria-pressed={model === item}
            />
          ))}
        </div>
        <div className="size-btn-container">
          {sizes.map(({ label, value }) => (
            <button
              key={label}
              className="size-btn"
              style={{ backgroundColor: size === value ? "white" : "transparent", color: size === value ? "black" : "white" }}
              onClick={() => setSize(value)}
              aria-pressed={size === value}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
