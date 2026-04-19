"use client";

import * as React from "react";

type NeonButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  "data-testid"?: string;
};

export function NeonButton({ className, "data-testid": dataTestId, ...props }: NeonButtonProps) {
  return (
    <button
      data-testid={dataTestId}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-[14px] px-4 py-3",
        "border border-[rgba(168,85,247,0.35)]",
        "bg-[rgba(168,85,247,0.10)] text-[rgba(245,245,250,0.95)]",
        "backdrop-blur-[6px] transition-transform duration-150 ease-out",
        "hover:-translate-y-[1px] hover:bg-[rgba(168,85,247,0.16)]",
        "active:translate-y-0 active:scale-[0.99]",
        "focus-visible:outline-none focus-visible:focus-ring",
        "disabled:opacity-55 disabled:cursor-not-allowed",
        className ?? "",
      ].join(" ")}
      {...props}
    />
  );
}