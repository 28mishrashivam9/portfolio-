import React, { useEffect, useRef } from "react";

const CustomCursor: React.FC = () => {
  const cursorGlowRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.innerWidth <= 768) return;

    let mouseX = 0,
      mouseY = 0;
    let glowX = 0,
      glowY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.left = mouseX + "px";
        cursorDotRef.current.style.top = mouseY + "px";
      }
    };

    const animateGlow = () => {
      glowX += (mouseX - glowX) * 0.1;
      glowY += (mouseY - glowY) * 0.1;

      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.left = glowX + "px";
        cursorGlowRef.current.style.top = glowY + "px";
      }

      requestAnimationFrame(animateGlow);
    };

    document.addEventListener("mousemove", onMouseMove);
    const animationFrame = requestAnimationFrame(animateGlow);

    const onMouseEnter = () => cursorDotRef.current?.classList.add("hover");
    const onMouseLeave = () => cursorDotRef.current?.classList.remove("hover");

    const interactiveElements = document.querySelectorAll(
      "a, button, .btn, .skill-category, .project-card, .award-card, .education-card, .contact-method",
    );
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", onMouseEnter);
      el.addEventListener("mouseleave", onMouseLeave);
    });

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(animationFrame);
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", onMouseEnter);
        el.removeEventListener("mouseleave", onMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div ref={cursorGlowRef} className="cursor-glow" />
      <div ref={cursorDotRef} className="cursor-dot" />
    </>
  );
};

export default CustomCursor;
