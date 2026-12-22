interface AdminWelcomeBannerProps {
  heading: string;
  description: string;
  backgroundImage: string;
}

export function AdminWelcomeBanner({
  heading,
  description,
  backgroundImage,
}: AdminWelcomeBannerProps) {
  return (
    <section
      aria-label="Admin welcome banner"
      className="relative flex min-h-36 w-full items-center overflow-hidden rounded-hero border border-border bg-subtle shadow-card transition-colors duration-200 ease-out dark:bg-surface sm:min-h-40 lg:min-h-44"
    >
      {/* Full-width Welcome Banner background image anchored right so laptop, plant & books stay intact */}
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none"
      />

      {/* Measured contrast scrim for crisp text legibility in both Light and Dark themes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-surface/90 via-surface/55 to-transparent sm:from-surface/40 sm:via-transparent sm:to-transparent dark:from-canvas/95 dark:via-canvas/85 dark:to-canvas/30"
      />

      {/* HTML/React Welcome Heading & Description */}
      <div className="relative z-10 w-full px-6 py-6 sm:px-8 sm:py-7">
        <div className="max-w-xl">
          <h2 className="type-h1 text-ink text-balance">
            {heading} <span aria-hidden="true">👋</span>
          </h2>
          <p className="mt-1.5 type-body text-ink-secondary">{description}</p>
        </div>
      </div>
    </section>
  );
}
