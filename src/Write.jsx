import { useEffect, useRef, useState } from "react";

// Adds the class "on" once the element scrolls into view
export function InView({ className = "", children, ...rest }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setOn(true);
        io.disconnect();
      }
    }, { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${className} ${on ? "on" : ""}`} {...rest}>
      {children}
    </div>
  );
}

// Writes text letter by letter. delay is in seconds.
export function Write({ text, delay = 0, speed = 0.05 }) {
  let i = 0;
  return (
    <span className="write" aria-label={text} role="text">
      {text.split(" ").map((word, w) => (
        <span key={w} aria-hidden="true">
          <span className="word">
            {[...word].map((ch, c) => (
              <span key={c} className="ch" style={{ animationDelay: `${delay + i++ * speed}s` }}>
                {ch}
              </span>
            ))}
          </span>{" "}
        </span>
      ))}
    </span>
  );
}