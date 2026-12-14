import React from "react";

export function SectionFrame({
  id,
  eyebrowNum,
  eyebrowTitle,
  eyebrowRight,
  children,
  topRule = true,
  className = "",
}: {
  id: string;
  eyebrowNum?: string;
  eyebrowTitle?: string;
  eyebrowRight?: string;
  children: React.ReactNode;
  topRule?: boolean;
  className?: string;
}) {
  return (
    <section className={`relative ${className}`} data-choreo="true" id={id}>
      {topRule && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px origin-left bg-line"
          data-draw-rule="true"
        />
      )}
      <div className="relative mx-auto max-w-[1280px] border-x border-line">
        <span aria-hidden="true" className="tick tick-half z-[31] -top-[5px] -left-[6px]" data-draw-tick="true" />
        <span aria-hidden="true" className="tick tick-half z-[31] -top-[5px] -right-[5px]" data-draw-tick="true" />
        {eyebrowTitle && (
          <div className="sticky top-12 z-30 border-y border-line bg-bg/60 backdrop-blur-md" data-draw-eyebrow="true">
            <div className="flex items-center justify-between gap-4 px-6 py-3 md:px-10">
              <p className="hud-label text-muted">
                {eyebrowNum && (
                  <>
                    <span className="text-faint">{eyebrowNum}</span>
                    <span aria-hidden="true" className="mx-2 text-faint">
                      /
                    </span>
                  </>
                )}
                {eyebrowTitle}
              </p>
              {eyebrowRight && <p className="hud-label hidden text-faint sm:block">{eyebrowRight}</p>}
            </div>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
