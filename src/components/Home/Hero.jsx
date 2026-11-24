
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";

function Hero() {
  return (
    <section className="relative overflow-hidden px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.25em] text-muted-foreground">
            Welcome to Signet
          </p>

          <h1 className="text-5xl font-semibold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            Ideas worth
            <span className="block text-muted-foreground">
              remembering.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            A space for curious minds to explore technology, share
            experiences, and turn thoughts into something meaningful.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Explore articles
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/signup"
              className="inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-colors hover:bg-accent"
            >
              Start writing
            </Link>
          </div>
        </div>

        <div className="mt-20 flex items-center gap-3 text-sm text-muted-foreground">
          <ArrowDown size={16} />
          <span>Discover the latest stories</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
