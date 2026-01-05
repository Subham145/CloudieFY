import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import GLOBE from "vanta/dist/vanta.globe.min";

const VantaGlobe = ({ darkMode }) => {
  const vantaRef = useRef(null);
  const vantaEffect = useRef(null);

  useEffect(() => {
    // Kill the previous instance so we can apply new density settings
    if (vantaEffect.current) {
      vantaEffect.current.destroy();
    }

    vantaEffect.current = GLOBE({
      el: vantaRef.current,
      THREE,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.0,
      minWidth: 200.0,
      scale: 1.0,
      scaleMobile: 1.0,
      size: 1.1,
      // COLORS: Use a darker grey (0x333333) for light mode lines
      color: darkMode ? 0xffffff : 0x333333,
      color2: 0xea005a,
      backgroundColor: darkMode ? 0x000000 : 0xffffff,
      
      // MESH DENSITY FIX:
      // Increasing points and decreasing spacing forces the 'graph' lines to connect
      points: darkMode ? 10.0 : 20.0,      // Doubled points for Light Mode
      maxDistance: darkMode ? 20.0 : 22.0, // Ensures lines bridge the gaps
      spacing: darkMode ? 15.0 : 13.0,     // Tighter grid for Light Mode
    });

    return () => {
      if (vantaEffect.current) vantaEffect.current.destroy();
    };
  }, [darkMode]);

  return (
    <div
      ref={vantaRef}
      className="absolute inset-0 z-0"
      style={{ width: "100%", height: "100%" }}
    />
  );
};

export default VantaGlobe;