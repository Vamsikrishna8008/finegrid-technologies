"use client";

import { useState } from "react";

interface PageBannerProps {
  title: string;
  backgroundImage?: string;
}

export function PageBanner({ title, backgroundImage }: PageBannerProps) {
  const [imageError, setImageError] = useState(false);
  const showImage = Boolean(backgroundImage && !imageError);

  return (
    <section className="relative flex min-h-[280px] w-full items-center justify-center overflow-hidden bg-[#0a1628] pt-20 sm:min-h-[340px] lg:min-h-[380px]">
      {showImage ? (
        <img
          src={backgroundImage}
          alt=""
          aria-hidden="true"
          onError={() => setImageError(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(59,130,246,0.28),transparent_58%),linear-gradient(135deg,#0f2947_0%,#0b192c_50%,#050b14_100%)]"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:44px_44px]" />
        </div>
      )}

      {/* Dark readability overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-slate-950/65 via-slate-950/45 to-black/85"
      />

      {/* Centered Title */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-white drop-shadow-md sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <span className="mx-auto mt-3 block h-0.5 w-12 rounded-full bg-[var(--color-primary)]" />
      </div>
    </section>
  );
}
