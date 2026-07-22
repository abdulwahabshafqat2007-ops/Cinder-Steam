import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="font-mono text-xs tracking-widest text-sage uppercase mb-4">
            Today&rsquo;s roast — Riverside Reserve
          </p>
          <h1 className="font-display italic text-5xl md:text-6xl leading-[1.05] mb-6">
            Cinder <span className="text-brass">&amp;</span> Steam
          </h1>
          <p className="text-muted text-lg max-w-md mb-8">
            Small-batch roasted, brewed to order, ready when you get here.
            No app to download — just order ahead and skip the line.
          </p>
          <div className="flex gap-4">
            <Link
              href="/order"
              className="px-6 py-3 rounded-full bg-brass text-bg font-medium hover:bg-brass-dim transition-colors"
            >
              Order for pickup
            </Link>
            <Link
              href="/menu"
              className="px-6 py-3 rounded-full border border-bg-raised text-ink hover:border-brass transition-colors"
            >
              See the menu
            </Link>
          </div>
        </div>

        <div className="relative flex justify-center">
          <svg viewBox="0 0 240 260" className="w-64 h-64" aria-hidden="true">
            {/* cup */}
            <path
              d="M50 140 L60 220 Q60 235 75 235 L165 235 Q180 235 180 220 L190 140 Z"
              style={{
                fill: "rgb(var(--color-bg-raised))",
                stroke: "rgb(var(--color-brass))",
              }}
              strokeWidth="2"
            />
            <ellipse
              cx="120"
              cy="140"
              rx="70"
              ry="12"
              style={{ fill: "rgb(var(--color-rust))" }}
            />
            {/* handle */}
            <path
              d="M190 155 Q225 155 225 180 Q225 205 190 205"
              fill="none"
              style={{ stroke: "rgb(var(--color-brass))" }}
              strokeWidth="8"
              strokeLinecap="round"
            />
            {/* steam wisps */}
            <path
              className="steam-wisp"
              d="M100 130 Q90 100 105 80 Q115 65 105 45"
              fill="none"
              style={{
                stroke: "rgb(var(--color-muted))",
                animationDelay: "0s",
              }}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              className="steam-wisp"
              d="M130 130 Q140 105 125 85 Q115 70 128 50"
              fill="none"
              style={{
                stroke: "rgb(var(--color-muted))",
                animationDelay: "1.3s",
              }}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              className="steam-wisp"
              d="M155 130 Q165 100 150 80 Q142 65 155 45"
              fill="none"
              style={{
                stroke: "rgb(var(--color-muted))",
                animationDelay: "2.6s",
              }}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </section>

      <section className="border-t border-bg-raised bg-bg-alt">
        <div className="max-w-6xl mx-auto px-6 py-16 grid sm:grid-cols-3 gap-8 text-center">
          <div>
            <p className="font-display italic text-2xl text-brass mb-2">01</p>
            <p className="text-muted text-sm">
              Order ahead online, pick a pickup time
            </p>
          </div>
          <div>
            <p className="font-display italic text-2xl text-brass mb-2">02</p>
            <p className="text-muted text-sm">
              We roast and pull each order fresh
            </p>
          </div>
          <div>
            <p className="font-display italic text-2xl text-brass mb-2">03</p>
            <p className="text-muted text-sm">
              Walk in, grab it, no waiting in line
            </p>
          </div>
        </div>
      </section>
    </>
  );
}