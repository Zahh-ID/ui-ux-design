import Link from "next/link";
import type { ReactNode } from "react";

export function PrototypePage({
  title,
  designUrl,
  reportUrl,
  children,
}: {
  title: string;
  designUrl: string;
  reportUrl: string;
  children?: ReactNode;
}) {
  return (
    <header className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b-2 border-black px-4 py-2 sm:px-6">
      <div className="flex items-center gap-4">
        <Link className="text-sm font-bold underline" href="/#work">
          Back to Work
        </Link>
        <h1 className="font-display text-lg font-semibold">{title}</h1>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {children}
        <a
          className="rounded-full border border-black bg-card-light px-3 py-2 text-sm font-bold hover:bg-primary/40"
          href={reportUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Read report (PDF)
        </a>
        <a
          className="rounded-full border border-black bg-primary px-3 py-2 text-sm font-bold hover:bg-primary-dark"
          href={designUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open design in Figma
        </a>
      </div>
    </header>
  );
}
