import React, { useEffect, useRef } from "react";
import { motion, useSpring } from "framer-motion";

const SmoothCursor = ({
  size = 24,
  color = "#ea005a",
  disabled = false,
}) => {
  const x = useSpring(0, { stiffness: 600, damping: 40 });
  const y = useSpring(0, { stiffness: 600, damping: 40 });
  const rotate = useSpring(0, { stiffness: 300, damping: 30 });

  const lastPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef(0);
  const latestEvent = useRef(null);

  useEffect(() => {
    if (disabled) return;

    const update = () => {
      rafRef.current = 0;
      const e = latestEvent.current;
      if (!e) return;

      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      const angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;

      // Smooth follow in absolute page coordinates
      x.set(e.clientX + window.scrollX);
      y.set(e.clientY + window.scrollY);
      rotate.set(angle);

      lastPos.current = { x: e.clientX, y: e.clientY };
    };

    const move = (e) => {
      latestEvent.current = e;
      if (rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(update);
    };

    document.body.style.cursor = "none";
    window.addEventListener("mousemove", move);

    return () => {
      document.body.style.cursor = "auto";
      window.removeEventListener("mousemove", move);
      latestEvent.current = null;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [x, y, rotate, disabled]);

  if (disabled) return null;

  return (
    <motion.div
      style={{
        left: x,
        top: y,
        rotate,
      }}
      className="fixed z-[9999] pointer-events-none will-change-transform"
    >
      {/* Arrow SVG */}
      <svg
        width={size}
        height={size * 1.4}
        viewBox="0 0 24 34"
        fill="none"
      >
        <path
          d="M12 0L24 34L12 26L0 34L12 0Z"
          fill={color}
        />
      </svg>
    </motion.div>
  );
};

export default SmoothCursor;
