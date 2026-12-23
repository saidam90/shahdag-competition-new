import transportationImage from "@/assets/transportation.webp";

// Paste the Android (Google Play) link here once the app is published
const GOOGLE_PLAY_URL = "";

// Black store badge, same in light and dark mode
const storeBadgeClass =
  "inline-flex items-center gap-2 sm:gap-3 rounded-lg bg-black text-white border border-neutral-500 pl-2.5 pr-3.5 sm:pl-3 sm:pr-5 py-1.5 sm:py-2 sm:min-w-[190px]";

const Transportation = () => {
  return (
    <section
      id="transportation"
      className="md:py-16 px-4 bg-background scroll-mt-20"
    >
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-4xl md:text-5xl font-bold text-primary text-center mb-12">
          Travel & Transportation
        </h1>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden shadow-lg h-[300px] md:h-[500px]">
            <img
              src={transportationImage}
              alt="Winter transportation with snow tires"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">
                Flight to Baku
              </h2>
              <p className="text-lg mb-2">
                Book with{" "}
                <a
                  href="https://www.azal.az"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-semibold"
                >
                  AZAL
                </a>{" "}
                and enjoy a <span className="font-semibold">30% discount</span>{" "}
                using the promo code{" "}
                <span className="inline-block bg-primary/10 text-primary px-2 py-0.5 rounded font-mono font-bold">
                  AZALWINTER2027
                </span>
                .
              </p>
              <ul className="text-base space-y-1 text-muted-foreground">
                <li>
                  <span className="font-semibold text-foreground">
                    Sales period:
                  </span>{" "}
                  23 Dec 2026 – 20 Mar 2027
                </li>
                <li>
                  <span className="font-semibold text-foreground">
                    Travel period:
                  </span>{" "}
                  01 Mar 2027 – 20 Mar 2027
                </li>
                <li>
                  <span className="font-semibold text-foreground">
                    Network:
                  </span>{" "}
                  To/from Baku, round trip only
                </li>
              </ul>
            </div>

            <div className="border-t border-border pt-6">
              <h2 className="text-2xl font-bold text-primary mb-3">
                Transfer Service
              </h2>
              <p className="text-lg mb-2">
                <span className="font-semibold">
                  Baku Airport – Shahdag Mountain Resort – Baku Airport
                </span>
              </p>
              <p className="text-lg mb-2">
                Alpha X Sports Events Marketing L.L.C is the company authorized
                by the Azerbaijan Winter Sports Federation for ISMF European
                Championships | ISMF World Cup 2026 as Official Transfer
                Operator and Accreditation Supplier.
              </p>
              <p className="text-lg mb-2">
                Book your transfer through{" "}
                <a
                  href="https://events.alphaxsports.ae/event/5/transfer-service-baku-airport-shahdag-ski-resort-baku-airport"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-semibold"
                >
                  this link
                </a>
                .
              </p>
              <p className="text-lg">
                For questions, please contact{" "}
                <a
                  href="mailto:baku@alphaxsports.ae"
                  className="text-primary hover:underline font-medium"
                >
                  baku@alphaxsports.ae
                </a>
                .
              </p>
            </div>

            {/* <div className="border-t border-border pt-6">
              <h2 className="text-2xl font-bold text-primary mb-3">
                Shuttle Bus
              </h2>
              <p className="text-lg mb-2">
                For your convenience, a shuttle bus between Baku and Shahdag is
                available at a special rate.
              </p>
              <p className="text-lg mb-2">
                To reserve a seat, please contact us in advance at{" "}
                <a
                  href="mailto:info@wintersports.az"
                  className="text-primary hover:underline font-medium"
                >
                  info@wintersports.az
                </a>
                .
              </p>
              <p className="text-lg">
                Enjoy a comfortable journey, allowing you to focus on the
                upcoming adventure. The schedule will be shared a week prior to
                the race.
              </p>
            </div> */}
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-center">
          <h2 className="w-full text-xl sm:text-2xl font-bold text-primary mb-2">
            Book your transfer in the ISMF Shahdag app
          </h2>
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
                <svg viewBox="0 0 24 26" className="shrink-0 w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true">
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

export default Transportation;
