import heroPoster from "../assets/images/hero.webp";
import hero from "../assets/videos/hero.mp4";
import smallHero from "../assets/videos/smallHero.mp4";
import smallHeroPoster from "../assets/videos/smallHero.webp";

export { heroPoster };
export { default as appleImg } from "../assets/images/apple.svg";
export { default as searchImg } from "../assets/images/search.svg";
export { default as bagImg } from "../assets/images/bag.svg";
export { default as watchImg } from "../assets/images/watch.svg";
export { default as rightImg } from "../assets/images/right.svg";
export { default as replayImg } from "../assets/images/replay.svg";
export { default as playImg } from "../assets/images/play.svg";
export { default as pauseImg } from "../assets/images/pause.svg";
export { default as explore1Img } from "../assets/images/explore1.webp";
export { default as explore2Img } from "../assets/images/explore2.webp";
export { default as chipImg } from "../assets/images/chip.webp";
export { default as frameImg } from "../assets/images/frame.webp";

// Vite emits hashed URLs. Importing a URL never fetches the clip itself.
const clips = import.meta.glob("../assets/videos/*.{mp4,webp}", {
  eager: true, import: "default", query: "?url",
});

export function clip(name, mobile) {
  if (name === "hero") {
    return mobile ? { src: smallHero, poster: smallHeroPoster } : { src: hero, poster: heroPoster };
  }
  const path = "../assets/videos/" + name;
  return {
    src: clips[path + (mobile ? "-mobile.mp4" : ".mp4")],
    poster: clips[path + ".webp"],
  };
}
