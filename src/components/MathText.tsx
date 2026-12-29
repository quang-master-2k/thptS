"use client";

import React, { useMemo } from "react";
import katex from "katex";

interface MathTextProps {
  text: string;
  className?: string;
}

type Segment =
  | { type: "text"; content: string }
  | { type: "inline"; content: string }
  | { type: "block"; content: string };

function parseMathSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  // Match $$...$$ first, then $...$ (non-greedy, allowing escaped \$)
  const regex = /\$\$([\s\S]+?)\$\$|\$((?:\\\$|[^$\n])+?)\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: "text",
        content: input.slice(lastIndex, match.index),
      });
    }
    if (match[1] !== undefined) {
      segments.push({ type: "block", content: match[1].trim() });
    } else if (match[2] !== undefined) {
      segments.push({ type: "inline", content: match[2].trim() });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({ type: "text", content: input.slice(lastIndex) });
  }
  return segments;
}

function renderLatex(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return latex;
  }
}

export function MathText({ text, className = "" }: MathTextProps) {
  const rendered = useMemo(() => {
    if (!text) return null;
    const segments = parseMathSegments(text);
    return segments.map((seg, idx) => {
      if (seg.type === "text") {
        // Preserve explicit newlines cleanly
        const lines = seg.content.split("\n");
        return (
          <React.Fragment key={idx}>
            {lines.map((line, lineIdx) => (
              <React.Fragment key={lineIdx}>
                {line}
                {lineIdx < lines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </React.Fragment>
        );
      }

      if (seg.type === "block") {
        return (
          <div
            key={idx}
            className="my-2 overflow-x-auto"
            dangerouslySetInnerHTML={{
              __html: renderLatex(seg.content, true),
            }}
          />
        );
      }

      return (
        <span
          key={idx}
          dangerouslySetInnerHTML={{
            __html: renderLatex(seg.content, false),
          }}
        />
      );
    });
  }, [text]);

  return <span className={className}>{rendered}</span>;
}

export function MathBlock({
  latex,
  className = "",
}: {
  latex: string;
  className?: string;
}) {
  const html = useMemo(() => renderLatex(latex, true), [latex]);
  return (
    <div
      className={`overflow-x-auto ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
