import React, { useEffect, useRef } from "react";

const BackgroundGraphics: React.FC = () => {
  const devBgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const codeSymbols = [
      "<>",
      "/>",
      "{",
      "}",
      "()",
      "=>",
      "[]",
      "&&",
      "||",
      "!=",
      "==",
      "++",
      "--",
      "/**/",
      "#",
      "@",
      "...",
      "fn",
      "var",
      "let",
      "const",
      "async",
      "await",
      "return",
      "class",
      ".NET",
      "C#",
      "SQL",
      "API",
      "MVC",
    ];

    const createCodeSymbol = () => {
      if (!devBgRef.current) return;

      const symbol = document.createElement("div");
      symbol.className = "code-symbol";
      symbol.textContent = codeSymbols[Math.floor(Math.random() * codeSymbols.length)];
      symbol.style.left = Math.random() * 100 + "%";
      symbol.style.top = "-50px";
      symbol.style.position = "absolute";
      symbol.style.fontFamily = "'JetBrains Mono', 'Fira Code', monospace";
      symbol.style.fontWeight = "700";
      symbol.style.color = "var(--primary)";
      symbol.style.opacity = "0.04";
      symbol.style.userSelect = "none";
      symbol.style.pointerEvents = "none";

      const duration = 15 + Math.random() * 20;
      symbol.style.transition = `transform ${duration}s linear, opacity 1s ease`;

      devBgRef.current.appendChild(symbol);

      // Animate falling
      requestAnimationFrame(() => {
        symbol.style.transform = `translateY(${window.innerHeight + 100}px)`;
      });

      // Remove after animation
      setTimeout(() => symbol.remove(), duration * 1000);
    };

    // Initial symbols
    for (let i = 0; i < 15; i++) {
      setTimeout(createCodeSymbol, i * 500);
    }

    const interval = setInterval(createCodeSymbol, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dev-bg" ref={devBgRef}>
      <div className="grid-pattern"></div>
      <div className="floating-circle" style={{ top: "10%", left: "10%", width: "300px", height: "300px" }}></div>
      <div className="floating-circle" style={{ top: "60%", left: "80%", width: "400px", height: "400px", animationDelay: "-5s" }}></div>
      <div className="floating-circle" style={{ top: "20%", left: "70%", width: "250px", height: "250px", animationDelay: "-10s" }}></div>
      <div className="floating-circle" style={{ top: "80%", left: "20%", width: "350px", height: "350px", animationDelay: "-15s" }}></div>
    </div>
  );
};

export default BackgroundGraphics;
