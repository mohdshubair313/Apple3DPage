import gsap from "gsap"
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);

export const animateWithGsap = (target, AnimationProps, scrollProps) => {
    gsap.to(target, {
        ...AnimationProps,
        scrollTrigger: {
            trigger: target,
            toggleActions: 'play pause resume pause',
            start: 'top 85%',
            ...scrollProps,
        }
    })
}
