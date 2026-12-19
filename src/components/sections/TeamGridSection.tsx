"use client";

import { useEffect, useState } from "react";
import { ChevronRight, X } from "lucide-react";
import { teamPageContent, type TeamMember } from "@/config/about";

function MemberAvatar({
  member,
  broken,
  onError,
  sizeClass,
}: {
  member: TeamMember;
  broken: boolean;
  onError: () => void;
  sizeClass: string;
}) {
  const showImage = Boolean(member.image && !broken);

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full border border-white/15 bg-gradient-to-b from-slate-500 via-slate-700 to-slate-900 shadow-xl ${sizeClass}`}
    >
      {showImage ? (
        <img
          src={member.image}
          alt={member.name}
          onError={onError}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.2),transparent_60%),linear-gradient(180deg,#52525b_0%,#27272a_100%)] text-white">
          <span className="font-heading text-3xl font-bold tracking-tight text-white/95 sm:text-4xl">
            {member.initials}
          </span>
        </div>
      )}
    </div>
  );
}

export function TeamGridSection() {
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  useEffect(() => {
    if (!selectedMember) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedMember(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedMember]);

  return (
    <section className="bg-black py-16 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Two-column leadership & team grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-16">
          {teamPageContent.members.map((member) => (
            <article
              key={member.id}
              className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left"
            >
              <MemberAvatar
                member={member}
                broken={Boolean(brokenImages[member.id])}
                onError={() =>
                  setBrokenImages((prev) => ({ ...prev, [member.id]: true }))
                }
                sizeClass="h-40 w-40 sm:h-44 sm:w-44 xl:h-48 xl:w-48"
              />

              <div className="flex min-w-0 flex-1 flex-col pt-1">
                <h2 className="font-heading text-2xl font-bold italic tracking-tight text-white">
                  {member.name}
                </h2>

                <p className="mt-2 text-base font-medium text-[var(--color-primary)] sm:text-lg">
                  {member.role}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-200">
                  {member.shortBio}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedMember(member)}
                  className="mt-5 inline-flex items-center justify-center gap-1 self-center text-sm font-medium text-[var(--color-primary)] transition-colors hover:text-white sm:self-start"
                >
                  <span>Read More</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Member Bio Modal */}
      {selectedMember && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="team-modal-title"
          onClick={() => setSelectedMember(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl border border-white/15 bg-zinc-950 p-6 text-white shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setSelectedMember(null)}
              aria-label="Close profile dialog"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-slate-300 transition-colors hover:border-[var(--color-primary)] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
              <MemberAvatar
                member={selectedMember}
                broken={Boolean(brokenImages[selectedMember.id])}
                onError={() =>
                  setBrokenImages((prev) => ({
                    ...prev,
                    [selectedMember.id]: true,
                  }))
                }
                sizeClass="h-28 w-28"
              />

              <div className="text-center sm:text-left">
                <h3
                  id="team-modal-title"
                  className="font-heading text-2xl font-bold italic text-white"
                >
                  {selectedMember.name}
                </h3>
                <p className="mt-1 text-base font-medium text-[var(--color-primary)]">
                  {selectedMember.role}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-7 text-slate-200 sm:text-base">
              {selectedMember.fullBio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {selectedMember.specialties.map((specialty) => (
                <span
                  key={specialty}
                  className="rounded-full border border-[var(--color-primary)]/40 bg-[var(--color-primary)]/10 px-3 py-1 text-xs font-medium text-white"
                >
                  {specialty}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
