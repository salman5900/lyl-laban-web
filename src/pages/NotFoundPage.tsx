import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function NotFoundPage() {
  return (
    <main
      id="main-content"
      className="min-h-[76svh] bg-[#F7F8E9] text-[#351C14] flex items-center justify-center px-4 pt-28 pb-16"
    >
      <div className="max-w-[560px] text-center space-y-5">
        <h1 className="font-display-anton text-[clamp(4.5rem,14vw,8.5rem)] leading-[0.84] text-[#0E4785] tabular-nums">
          404
        </h1>
        <h2 className="font-display-anton text-3xl sm:text-4xl text-[#351C14]">
          THIS BOWL ISN&apos;T ON THE COUNTER
        </h2>
        <p className="text-base text-[#5F4336] leading-relaxed">
          The page you requested moved or does not exist. Head back to our showcase or jump straight into today&apos;s Dessert Series.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="btn-liquid [--btn-liquid-bg:#351C14] [--btn-liquid-ink:#F7F8E9] inline-flex items-center gap-2 rounded-full bg-[#1866B7] px-6 py-3 text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#F7F8E9]"
          >
            <span>BACK TO HOME</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/desserts"
            className="btn-liquid [--btn-liquid-bg:#351C14] [--btn-liquid-ink:#F7F8E9] inline-flex items-center gap-2 rounded-full border border-[#351C14]/25 px-6 py-3 text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#351C14] hover:border-[#351C14]"
          >
            <span>BROWSE DESSERTS</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
