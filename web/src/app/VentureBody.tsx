"use client";

import { useState } from "react";
import type { Venture } from "./data";

/**
 * Summary, highlights, stack and links for an experience entry.
 * On phones it starts collapsed (3-line summary, no highlights or stack)
 * with a [ MORE ] toggle; from sm up everything is always shown.
 */
export default function VentureBody({ venture: v }: { venture: Venture }) {
  const [open, setOpen] = useState(false);
  const phoneHidden = open ? "" : "max-sm:hidden";

  return (
    <>
      <p
        className={`font-body-md text-body-md text-on-surface mt-2 max-w-3xl ${
          open ? "" : "max-sm:line-clamp-3"
        }`}
      >
        {v.summary}
      </p>
      <ul
        className={`mt-3 flex flex-col gap-1 font-body-md text-body-md text-on-surface-variant text-sm max-w-3xl ${phoneHidden}`}
      >
        {v.points.map((point) => (
          <li key={point} className="flex gap-2">
            <span className="text-secondary" aria-hidden="true">
              &gt;
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 sm:gap-x-1.5">
        {v.stack.map((tech) => (
          <span
            key={tech}
            className={`bg-surface-variant text-on-surface px-1.5 py-0.5 font-label-caps text-label-caps text-[10px] ${phoneHidden}`}
          >
            {tech}
          </span>
        ))}
        {v.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="sm:ml-2 font-label-caps text-label-caps text-outline hover:text-secondary transition-colors"
          >
            {`[ ${link.label} ]`}
          </a>
        ))}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="sm:hidden font-label-caps text-label-caps text-secondary"
        >
          {open ? "[ LESS ]" : "[ MORE ]"}
        </button>
      </div>
    </>
  );
}
