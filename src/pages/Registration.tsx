import { ClipboardList } from "lucide-react";

// Paste the Android (Google Play) link here once the app is published
const GOOGLE_PLAY_URL = "";

// Black store badge, same in light and dark mode
const storeBadgeClass =
  "inline-flex items-center gap-2 sm:gap-3 rounded-lg bg-black text-white border border-neutral-500 pl-2.5 pr-3.5 sm:pl-3 sm:pr-5 py-1.5 sm:py-2 sm:min-w-[190px]";

const Registration = () => {
  return (
    <section
      id="registration"
      className="py-16 px-4 bg-secondary/30 scroll-mt-20"
    >
      <div className="container mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 bg-icon-gold rounded-full px-4 py-2 mb-4 md:mb-8">
          <ClipboardList className="w-5 h-5 text-white" />
          <span className="text-sm font-semibold text-white">REGISTRATION</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
          Register in the ISMF Shahdag App
        </h1>
        <p className="text-lg text-foreground mb-10">
          Download the official ISMF Shahdag app to register for the
          championships, book your transfer between Baku Airport and Shahdag,
          and keep everything for your trip in one place.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <a
            href="https://apps.apple.com/us/app/ismf-shahdag/id6846427229"
            target="_blank"
            rel="noopener noreferrer"
            className={`${storeBadgeClass} hover:bg-neutral-800 transition-colors`}
          >
            <svg
              viewBox="0 0 384 512"
              className="shrink-0 w-6 h-6 sm:w-8 sm:h-8 fill-current"
              aria-hidden="true"
            >
              <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
            </svg>
            <span className="text-left leading-none">
              <span className="block text-[9px] sm:text-[11px] uppercase tracking-wide mb-0 whitespace-nowrap">Download on the</span>
              <span className="block text-lg sm:text-2xl font-medium tracking-tight whitespace-nowrap">
                App Store
              </span>
            </span>
          </a>
          {(() => {
            const playBadge = (
              <>
                <svg viewBox="0 0 24 26" className="shrink-0 w-5 h-5 sm:w-7 sm:h-7" aria-hidden="true">
                  <polygon points="1,1 13,13 1,25" fill="#2FB6F0" />
                  <polygon points="1,1 17.5,10.2 13,13" fill="#3BCB7A" />
                  <polygon points="13,13 17.5,15.8 1,25" fill="#EA4335" />
                  <polygon points="17.5,10.2 23,13 17.5,15.8 13,13" fill="#FBBC04" />
                </svg>
                <span className="text-left leading-none">
                  <span className="block text-[9px] sm:text-[11px] uppercase tracking-wide mb-0 whitespace-nowrap">
                    Get it on
                  </span>
                  <span className="block text-lg sm:text-2xl font-medium tracking-tight whitespace-nowrap">
                    Google Play
                  </span>
                </span>
              </>
            );
            return GOOGLE_PLAY_URL ? (
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${storeBadgeClass} hover:bg-neutral-800 transition-colors`}
              >
                {playBadge}
              </a>
            ) : (
              <span
                className={`${storeBadgeClass} relative cursor-default`}
                aria-disabled="true"
                title="Coming soon"
              >
                {playBadge}
                <span className="absolute -top-2 -right-2 rounded-full bg-icon-gold text-white text-[10px] font-semibold uppercase px-2 py-0.5">
                  Soon
                </span>
              </span>
            );
          })()}
        </div>
      </div>
    </section>
  );
};

export default Registration;
