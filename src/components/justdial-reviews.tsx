import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { reviewPlatforms } from "@/lib/site-data";

export function JustdialReviews() {
  return (
    <section
      aria-labelledby="customer-reviews-title"
      className="mb-1 border-y border-border bg-white py-3 text-[#171717]"
    >
      <div className="site-container">
        <h2 id="customer-reviews-title" className="sr-only">
          Customer reviews and business enquiries
        </h2>
        <div className="grid divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
          <GoogleReviewsWidget />
          <div className="grid min-h-0 grid-rows-2 divide-y divide-border">
            {reviewPlatforms
              .filter((platform) => platform.id !== "google")
              .map((platform) => (
                <article
                  key={platform.id}
                  aria-labelledby={`reviews-${platform.id}-title`}
                  className="grid min-w-0 grid-cols-2 content-center items-center justify-items-center gap-x-3 gap-y-2 px-4 py-2 text-center lg:px-6"
                >
                  <p
                    className="col-start-1 row-start-1 flex h-7 items-center text-xl font-black leading-7"
                    aria-label={platform.source}
                  >
                    {platform.id === "justdial" ? (
                      <>
                        <span className="text-[#0756a3]">Just</span>
                        <span className="text-[#ad4800]">dial</span>
                      </>
                    ) : (
                      <>
                        <span className="text-[#24468e]">India</span>
                        <span className="text-[#bd2026]">MART</span>
                      </>
                    )}
                  </p>
                  <h3
                    id={`reviews-${platform.id}-title`}
                    className="col-start-2 row-start-1 mt-1 text-lg font-black leading-6"
                  >
                    {platform.title}
                  </h3>
                  <p className="sr-only">{platform.description}</p>
                  <div className="col-start-1 row-start-2 flex w-full shrink-0 flex-col items-center gap-0.5">
                    <p className="flex items-baseline gap-1.5 tabular-nums">
                      <span className="text-2xl font-black leading-8">
                        {platform.rating.toFixed(1)}
                      </span>
                      <span className="text-sm text-[#525252]">/ 5</span>
                    </p>
                    <span className="inline-flex gap-1" aria-hidden="true">
                      {Array.from({ length: 5 }, (_, index) => (
                        <span key={index} className="relative text-[#d6d3d1]">
                          <Star className="size-4 fill-current" />
                          <span
                            className="absolute inset-y-0 left-0 overflow-hidden text-[#ad4800]"
                            style={{
                              width: `${Math.min(1, Math.max(0, platform.rating - index)) * 100}%`,
                            }}
                          >
                            <Star className="size-4 fill-current" />
                          </span>
                        </span>
                      ))}
                    </span>
                    <p className="text-sm font-semibold text-[#525252]">
                      {platform.reviewCount.toLocaleString("en-IN")} {platform.reviewCountLabel}
                    </p>
                  </div>
                  <Button
                    asChild
                    className={`col-start-2 row-start-2 h-auto min-h-10 max-w-full whitespace-normal rounded-sm px-3 py-2 text-sm font-bold text-white ${platform.id === "indiamart" ? "bg-[#24468e] hover:bg-[#1b3570]" : "bg-[#0867bd] hover:bg-[#0756a3]"}`}
                  >
                    <a
                      href={platform.listingUrl}
                      aria-label={platform.linkAccessibleLabel}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {platform.linkLabel}
                      <ArrowUpRight className="shrink-0" />
                    </a>
                  </Button>
                </article>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function GoogleReviewsWidget() {
  const embed = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [index, setIndex] = useState(0);
  const [fallback, setFallback] = useState(false);
  const [paused, setPaused] = useState(false);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    const root = embed.current;
    if (!root) return;
    if (fallback) {
      const scripts = ["/reviews-data.js", "/rb-reviews-carousel.js"].map((src) => {
        const script = document.createElement("script");
        script.async = false;
        script.src = src;
        root.after(script);
        return script;
      });
      return () => scripts.forEach((script) => script.remove());
    }

    const src = "https://grwidget.com/v1/grwidget.js";
    if (!document.querySelector(`script[src="${src}"]`)) {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.defer = true;
      script.dataset.wpmeteorNooptimize = "true";
      script.onerror = () => script.remove();
      document.head.append(script);
    }

    const timeout = window.setTimeout(() => setFallback(true), 8000);
    const update = () => {
      const cards = root.querySelectorAll(".grw-showcase-track > .grw-review-card");
      if (cards.length) {
        window.clearTimeout(timeout);
        setCount(cards.length);
        setIndex((i) => i % cards.length);
      }
    };
    const observer = new MutationObserver(update);
    observer.observe(root, { childList: true, subtree: true });
    update();
    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, [fallback]);

  useEffect(() => {
    if (
      fallback ||
      manual ||
      paused ||
      count < 2 ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % count), 6000);
    return () => window.clearInterval(timer);
  }, [count, paused, manual, fallback]);

  function select(i: number) {
    setManual(true);
    setIndex((i + count) % count);
  }

  return (
    <article
      className="min-w-0 px-4 py-3 lg:px-6"
      aria-label="Google customer reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setManual(true)}
    >
      {fallback ? (
        <div key="saved" ref={embed} id="rb-reviews" data-title="What Our Customers Say" />
      ) : (
        <>
          <h3 className="mb-3 text-center text-xl font-bold">What Our Customers Say</h3>
          <style>{`
            #rbi-google .grw-showcase-track { display:block!important; transform:none!important; width:100%!important }
            #rbi-google .grw-showcase-track > .grw-review-card:not(:nth-child(${index + 1})) { display:none!important }
            #rbi-google .grw-review-card { width:100%!important; max-width:none!important; height:auto!important; min-height:0!important; padding:12px!important; box-shadow:none!important }
            #rbi-google .grw-feed-review-card__author { display:flex!important; flex-flow:row wrap!important; justify-content:center!important; align-items:center!important; gap:8px!important }
            #rbi-google .grw-feed-review-card__date { margin:0!important }
            #rbi-google .grw-feed-review-card__body, #rbi-google .grw-feed-review-card { gap:6px!important }
            #rbi-google .grw-showcase-viewport { min-height:0!important; height:auto!important }
            #rbi-google .grw-show-more-wrap { margin:4px auto!important }
            #rbi-google .grw-showcase-body { padding:8px!important }
            #rbi-google .grw-feed-review-card__grow { display:none!important }
            #rbi-google .grw-feed-review-card__footer { margin-top:6px!important; padding-top:6px!important }
            #rbi-google .grw-feed-review-card__body { min-height:0!important; height:auto!important }
            #rbi-google .grw-showcase-excerpt { min-height:3em!important }
          `}</style>
          <div
            key="widget"
            ref={embed}
            id="rbi-google"
            className="grwidget-embed"
            data-grwidget-key="cQtuPilHuZ7yW2mH69qlBvVn"
          />
          {count > 1 && (
            <div className="mt-2 flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="icon"
                aria-label="Previous review"
                onClick={() => select(index - 1)}
              >
                <ChevronLeft />
              </Button>
              <div className="flex flex-wrap justify-center">
                {Array.from({ length: count }, (_, i) => (
                  <button
                    key={i}
                    aria-label={`Review ${i + 1} of ${count}`}
                    aria-current={i === index}
                    className="grid h-8 w-5 place-items-center"
                    onClick={() => select(i)}
                  >
                    <span
                      className={`h-2 rounded-full ${i === index ? "w-4 bg-primary" : "w-2 bg-gray-300"}`}
                    />
                  </button>
                ))}
              </div>
              <Button
                variant="outline"
                size="icon"
                aria-label="Next review"
                onClick={() => select(index + 1)}
              >
                <ChevronRight />
              </Button>
            </div>
          )}
        </>
      )}
    </article>
  );
}
