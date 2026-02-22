"use client";

import { useEffect, useRef, useState } from "react";

interface IndiaMapProps {
  selectedState: string | null;
  onStateClick: (stateId: string) => void;
  stateIds: string[];
}

const STATE_ID_MAP: Record<string, string> = {
  RJ: "IN-RJ",
  UP: "IN-UP",
  MP: "IN-MP",
  MH: "IN-MH",
  GJ: "IN-GJ",
  BR: "IN-BR",
  HR: "IN-HR",
  PB: "IN-PB",
  KA: "IN-KA",
  TN: "IN-TN",
  WB: "IN-WB",
  DL: "IN-DL",
  JH: "IN-JH",
  UK: "IN-UT",
  CG: "IN-CT",
  JK: "IN-JK",
  HP: "IN-HP",
  AP: "IN-AP",
  TG: "IN-TG",
  KL: "IN-KL",
  OR: "IN-OR",
  AS: "IN-AS",
  SK: "IN-SK",
  AR: "IN-AR",
  NL: "IN-NL",
  MN: "IN-MN",
  MZ: "IN-MZ",
  TR: "IN-TR",
  ML: "IN-ML",
  GA: "IN-GA",
};

const REVERSE_MAP: Record<string, string> = {};
for (const [key, val] of Object.entries(STATE_ID_MAP)) {
  REVERSE_MAP[val] = key;
}

const ACTIVE_COLOR = "#800020";
const SELECTED_COLOR = "#FF6B00";
const HOVER_COLOR = "#FF8A33";
const INACTIVE_COLOR = "#E8DDD0";
const STROKE_COLOR = "#FFF8F0";

export default function IndiaMap({ selectedState, onStateClick, stateIds }: IndiaMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svgLoaded, setSvgLoaded] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    fetch("/images/india.svg")
      .then((res) => res.text())
      .then((svgText) => {
        container.innerHTML = svgText;
        const svg = container.querySelector("svg");
        if (!svg) return;

        const w = svg.getAttribute("width") || "611.86";
        const h = svg.getAttribute("height") || "695.70";
        if (!svg.getAttribute("viewBox")) {
          svg.setAttribute("viewBox", `0 0 ${parseFloat(w)} ${parseFloat(h)}`);
        }
        svg.removeAttribute("width");
        svg.removeAttribute("height");
        svg.style.width = "100%";
        svg.style.height = "100%";

        setSvgLoaded(true);
      });
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !svgLoaded) return;

    const svgPaths = container.querySelectorAll<SVGPathElement>("path[id^='IN-']");

    svgPaths.forEach((path) => {
      const svgId = path.getAttribute("id") || "";
      const dataId = REVERSE_MAP[svgId];
      const hasData = dataId ? stateIds.includes(dataId) : false;
      const isSelected = dataId === selectedState;

      path.style.transition = "fill 0.3s ease, stroke-width 0.3s ease, transform 0.2s ease";
      path.style.transformOrigin = "center";
      path.style.cursor = hasData ? "pointer" : "default";
      path.style.stroke = STROKE_COLOR;
      path.style.strokeWidth = isSelected ? "2" : "0.5";

      if (isSelected) {
        path.style.fill = SELECTED_COLOR;
        path.style.filter = "drop-shadow(0 2px 4px rgba(0,0,0,0.3))";
      } else if (hasData) {
        path.style.fill = ACTIVE_COLOR;
        path.style.filter = "none";
      } else {
        path.style.fill = INACTIVE_COLOR;
        path.style.filter = "none";
      }

      const existingClick = (path as unknown as Record<string, unknown>).__clickHandler as EventListener | undefined;
      if (existingClick) path.removeEventListener("click", existingClick);

      const existingEnter = (path as unknown as Record<string, unknown>).__enterHandler as EventListener | undefined;
      if (existingEnter) path.removeEventListener("mouseenter", existingEnter);

      const existingLeave = (path as unknown as Record<string, unknown>).__leaveHandler as EventListener | undefined;
      if (existingLeave) path.removeEventListener("mouseleave", existingLeave);

      if (hasData && dataId) {
        const clickHandler = () => onStateClick(dataId);
        const enterHandler = () => {
          if (dataId !== selectedState) {
            path.style.fill = HOVER_COLOR;
            path.style.filter = "drop-shadow(0 1px 3px rgba(0,0,0,0.2))";
          }
        };
        const leaveHandler = () => {
          if (dataId !== selectedState) {
            path.style.fill = dataId === selectedState ? SELECTED_COLOR : ACTIVE_COLOR;
            path.style.filter = dataId === selectedState ? "drop-shadow(0 2px 4px rgba(0,0,0,0.3))" : "none";
          }
        };

        path.addEventListener("click", clickHandler);
        path.addEventListener("mouseenter", enterHandler);
        path.addEventListener("mouseleave", leaveHandler);

        (path as unknown as Record<string, unknown>).__clickHandler = clickHandler;
        (path as unknown as Record<string, unknown>).__enterHandler = enterHandler;
        (path as unknown as Record<string, unknown>).__leaveHandler = leaveHandler;
      }
    });
  }, [svgLoaded, selectedState, stateIds, onStateClick]);

  return (
    <div
      ref={containerRef}
      className="flex h-full w-full items-center justify-center"
    />
  );
}
