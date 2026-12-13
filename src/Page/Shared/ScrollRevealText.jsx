import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Renders a paragraph whose words reveal from muted to solid white on scroll.
 */
export default function ScrollRevealText({
    text,
    sizeClassName = "text-lg sm:text-xl md:text-2xl",
    className = "",
}) {
    const textRef = useRef(null);
    const words = text ? text.trim().split(/\s+/) : [];

    useEffect(() => {
        const ctx = gsap.context(() => {
            const wordSpans = textRef.current?.querySelectorAll(".reveal-word");

            if (!wordSpans?.length) return;

            gsap.fromTo(
                wordSpans,
                { color: "rgba(255, 255, 255, 0.22)" },
                {
                    color: "rgba(255, 255, 255, 1)",
                    stagger: 0.05,
                    ease: "none",
                    scrollTrigger: {
                        trigger: textRef.current,
                        start: "top 82%",
                        end: "bottom 42%",
                        scrub: 0.6,
                    },
                }
            );

            ScrollTrigger.refresh();
        }, textRef);

        return () => ctx.revert();
    }, [text]);

    return (
        <p
            ref={textRef}
            className={`${sizeClassName} leading-[1.7] font-normal tracking-normal ${className}`.trim()}
        >
            {words.map((word, index) => (
                <span
                    key={index}
                    className="reveal-word inline-block mr-[0.32em] last:mr-0"
                >
                    {word}
                </span>
            ))}
        </p>
    );
}
