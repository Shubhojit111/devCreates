import { Button } from '../components/ui/Button';

export const metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found on dev.creates.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[75svh] flex-col justify-center bg-black pt-28 pb-20 text-cream">
      <div className="site-container">
        <p className="text-[13px] uppercase tracking-[0.14em] text-cream/60">404 — Page not found</p>
        <h1 className="mt-6 font-display uppercase leading-[0.85] tracking-[-0.04em]">
          <span className="block text-[clamp(2.5rem,7vw,6rem)]">Wrong turn</span>
          <span className="block text-[clamp(2.5rem,7vw,6rem)] text-coral">on the map.</span>
        </h1>
        <p className="mt-6 max-w-[460px] text-[15px] leading-[1.6] text-cream/70">
          The page you requested doesn&apos;t exist or may have moved. Jump back to the homepage, explore our work, or
          book a free discovery call.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/" variant="white">
            Back to home
          </Button>
          <Button href="/work/" variant="outline-light">
            See our work
          </Button>
          <Button href="/contact/#book" variant="coral">
            Book a call
          </Button>
        </div>
      </div>
    </section>
  );
}
