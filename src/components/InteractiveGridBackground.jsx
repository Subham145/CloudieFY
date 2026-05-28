import React from "react";

const InteractiveGridBackground = () => {

  return (
    <div
      className="
        fixed
        inset-0
        z-0
        pointer-events-none
        overflow-hidden
      "
    >

      {/* GRID */}

      <div className="absolute inset-0 interactive-grid" />

      {/* GRADIENT GLOW */}

      <div
        className="
          absolute
          top-[-20%]
          left-[-10%]
          w-[700px]
          h-[700px]
          bg-[#ea005a]/10
          rounded-full
          blur-3xl
          animate-pulse
        "
      />

      <div
        className="
          absolute
          bottom-[-20%]
          right-[-10%]
          w-[700px]
          h-[700px]
          bg-violet-500/10
          rounded-full
          blur-3xl
          animate-pulse
        "
      />

    </div>
  );
};

export default InteractiveGridBackground;