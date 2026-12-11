"use client";

import { usePathname } from "next/navigation";
import { PrototypePage } from "./prototype-page";
import { useState, useSyncExternalStore, type ReactNode } from "react";

const desktopViewport = "(min-width: 768px)";
const embedOptions = "&embed-host=ui-ux.0xzahh.dev&device-frame=false&scaling=contain";
const industriUrl = "https://embed.figma.com/proto/hpcSxwr5Dzf0SMTwCRmEdW/Project";
const frames = [
  {
    id: "pendidikan",
    title: "Pendidikan interactive Figma prototype",
    src: "https://embed.figma.com/proto/JYfKR5p5sovQ3GU9jpa77b/Untitled?node-id=1-4&starting-point-node-id=1%3A4",
  },
  {
    id: "mobile",
    title: "Industri mobile Figma prototype",
    src: industriUrl + "?node-id=153-5702&starting-point-node-id=153%3A5702",
  },
  {
    id: "desktop",
    title: "Industri desktop Figma prototype",
    src: industriUrl + "?node-id=153-5754&starting-point-node-id=153%3A5754",
  },
] as const;
const modes = [
  { value: "mobile", label: "Mobile" },
  { value: "desktop", label: "Desktop" },
] as const;

function subscribe(onChange: () => void) {
  const media = window.matchMedia(desktopViewport);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getViewportMode(): (typeof modes)[number]["value"] {
  return window.matchMedia(desktopViewport).matches ? "desktop" : "mobile";
}

function getServerViewportMode() {
  return undefined;
}

export function PrototypeViewer({ children }: { children: ReactNode }) {
  const path = usePathname().replace(/\/$/, "");
  const isIndustri = path === "/industri";
  const isPendidikan = path === "/pendidikan";
  const isViewer = isIndustri || isPendidikan;
  const [mode, setMode] = useState<(typeof modes)[number]["value"]>();
  const viewportMode = useSyncExternalStore(subscribe, getViewportMode, getServerViewportMode);
  let activeFrame: (typeof frames)[number]["id"] | undefined;
  if (isIndustri) activeFrame = mode ?? viewportMode;
  if (isPendidikan) activeFrame = "pendidikan";

  return (
    <div className={isViewer ? "flex h-screen flex-col supports-[height:100dvh]:h-dvh" : undefined}>
      {isViewer ? (
        <PrototypePage
          title={isIndustri ? "Industri" : "Pendidikan"}
          designUrl={
            isIndustri
              ? "https://www.figma.com/design/hpcSxwr5Dzf0SMTwCRmEdW/Project?node-id=0-1&p=f"
              : "https://www.figma.com/design/JYfKR5p5sovQ3GU9jpa77b/Untitled?node-id=0-1&p=f"
          }
          reportUrl={
            isIndustri
              ? "/reports/laporan-industri-si-padu.pdf"
              : "/reports/laporan-pendidikan-nilara.pdf"
          }
        >
          {isIndustri && (
            <div
              role="group"
              aria-label="Prototype version"
              className="flex flex-wrap gap-2"
            >
              {modes.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={activeFrame === value}
                  onClick={() => setMode(value)}
                  className="rounded-full border border-black bg-card-light px-3 py-1.5 text-sm font-bold hover:bg-primary/40 aria-pressed:bg-primary aria-pressed:hover:bg-primary"
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </PrototypePage>
      ) : children}
      <div
        role={isViewer ? "main" : undefined}
        aria-hidden={!isViewer}
        className={`flex min-h-0 flex-col ${isViewer ? "flex-1" : "pointer-events-none invisible fixed inset-0"}`}
      >
        <div className="relative min-h-0 flex-1">
          {frames.map(({ id, title, src }) => {
            const isActive = id === activeFrame;
            return (
              <iframe
                key={id}
                className={`absolute inset-0 h-full w-full border-0 ${isActive ? "" : "pointer-events-none invisible"}`}
                title={title}
                src={src + embedOptions}
                aria-hidden={!isActive}
                tabIndex={isActive ? undefined : -1}
                allowFullScreen
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
