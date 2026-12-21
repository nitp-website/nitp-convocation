"use client";

import React, { createContext, useContext, useState } from "react";

interface WinterSnowContextValue {
  isSnowing: boolean;
  toggleSnow: () => void;
}

const WinterSnowContext = createContext<WinterSnowContextValue | null>(null);

export function useWinterSnow() {
  return useContext(WinterSnowContext);
}

interface FlakeConfig {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  rotate: string;
  opacity: number;
  kind: "crystal" | "dot";
}

const SNOWFLAKES: FlakeConfig[] = [
  { id: 1, left: "4%", size: 13, duration: "19s", delay: "-4s", drift: "22px", rotate: "140deg", opacity: 0.52, kind: "crystal" },
  { id: 2, left: "9%", size: 5, duration: "15s", delay: "-11s", drift: "-16px", rotate: "0deg", opacity: 0.58, kind: "dot" },
  { id: 3, left: "14%", size: 11, duration: "23s", delay: "-7s", drift: "26px", rotate: "-120deg", opacity: 0.45, kind: "crystal" },
  { id: 4, left: "18%", size: 4, duration: "17s", delay: "-14s", drift: "-20px", rotate: "0deg", opacity: 0.5, kind: "dot" },
  { id: 5, left: "23%", size: 6, duration: "21s", delay: "-2s", drift: "18px", rotate: "0deg", opacity: 0.62, kind: "dot" },
  { id: 6, left: "28%", size: 14, duration: "25s", delay: "-16s", drift: "-24px", rotate: "160deg", opacity: 0.48, kind: "crystal" },
  { id: 7, left: "32%", size: 5, duration: "16s", delay: "-9s", drift: "14px", rotate: "0deg", opacity: 0.55, kind: "dot" },
  { id: 8, left: "37%", size: 12, duration: "22s", delay: "-5s", drift: "-19px", rotate: "-110deg", opacity: 0.44, kind: "crystal" },
  { id: 9, left: "42%", size: 4, duration: "18s", delay: "-13s", drift: "22px", rotate: "0deg", opacity: 0.54, kind: "dot" },
  { id: 10, left: "47%", size: 13, duration: "24s", delay: "-19s", drift: "-26px", rotate: "130deg", opacity: 0.5, kind: "crystal" },
  { id: 11, left: "51%", size: 6, duration: "17s", delay: "-3s", drift: "16px", rotate: "0deg", opacity: 0.6, kind: "dot" },
  { id: 12, left: "56%", size: 11, duration: "21s", delay: "-10s", drift: "-22px", rotate: "-150deg", opacity: 0.42, kind: "crystal" },
  { id: 13, left: "61%", size: 5, duration: "16s", delay: "-8s", drift: "20px", rotate: "0deg", opacity: 0.56, kind: "dot" },
  { id: 14, left: "66%", size: 14, duration: "26s", delay: "-21s", drift: "-25px", rotate: "120deg", opacity: 0.46, kind: "crystal" },
  { id: 15, left: "70%", size: 4, duration: "18s", delay: "-6s", drift: "15px", rotate: "0deg", opacity: 0.52, kind: "dot" },
  { id: 16, left: "74%", size: 12, duration: "20s", delay: "-15s", drift: "-18px", rotate: "145deg", opacity: 0.48, kind: "crystal" },
  { id: 17, left: "79%", size: 6, duration: "23s", delay: "-12s", drift: "24px", rotate: "0deg", opacity: 0.6, kind: "dot" },
  { id: 18, left: "83%", size: 11, duration: "19s", delay: "-1s", drift: "-21px", rotate: "-135deg", opacity: 0.45, kind: "crystal" },
  { id: 19, left: "88%", size: 5, duration: "15s", delay: "-11s", drift: "17px", rotate: "0deg", opacity: 0.54, kind: "dot" },
  { id: 20, left: "92%", size: 13, duration: "24s", delay: "-17s", drift: "-23px", rotate: "155deg", opacity: 0.5, kind: "crystal" },
  { id: 21, left: "96%", size: 4, duration: "18s", delay: "-9s", drift: "14px", rotate: "0deg", opacity: 0.52, kind: "dot" },
  { id: 22, left: "20%", size: 10, duration: "22s", delay: "-18s", drift: "21px", rotate: "100deg", opacity: 0.4, kind: "crystal" },
  { id: 23, left: "45%", size: 5, duration: "20s", delay: "-14s", drift: "-17px", rotate: "0deg", opacity: 0.52, kind: "dot" },
  { id: 24, left: "64%", size: 10, duration: "25s", delay: "-20s", drift: "19px", rotate: "-125deg", opacity: 0.42, kind: "crystal" },
  { id: 25, left: "85%", size: 6, duration: "21s", delay: "-4s", drift: "-15px", rotate: "0deg", opacity: 0.58, kind: "dot" },
  { id: 26, left: "7%", size: 11, duration: "27s", delay: "-22s", drift: "25px", rotate: "115deg", opacity: 0.44, kind: "crystal" },
];

type FlakeStyle = React.CSSProperties & {
  "--flake-drift": string;
  "--flake-opacity": number;
  "--flake-rotate": string;
};

export function WinterSnowProvider({ children }: { children: React.ReactNode }) {
  const [isSnowing, setIsSnowing] = useState(true);
  const toggleSnow = () => setIsSnowing((prev) => !prev);

  return (
    <WinterSnowContext.Provider value={{ isSnowing, toggleSnow }}>
      {isSnowing && (
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none overflow-hidden z-20 motion-reduce:hidden print:hidden"
        >
          {SNOWFLAKES.map((flake) => {
            const style: FlakeStyle = {
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              "--flake-drift": flake.drift,
              "--flake-opacity": flake.opacity,
              "--flake-rotate": flake.rotate,
            };

            return (
              <span
                key={flake.id}
                style={style}
                className={`winter-flake ${flake.kind === "dot" ? "winter-flake-dot" : "winter-flake-crystal"}`}
              >
                {flake.kind === "crystal" && (
                  <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
                    <path
                      d="M12 2v20M3.34 7l17.32 10M20.66 7L3.34 17M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.8L7.5 10.6 6.7 13.6M19.5 9.8l-3 .8.8 3M6.7 10.4l.8 3-3 .8M17.3 10.4l-.8 3 3 .8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
            );
          })}
        </div>
      )}
      {children}
    </WinterSnowContext.Provider>
  );
}
