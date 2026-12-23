import Image from "next/image";
import { ClinicCta } from "@/components/clinic-cta";
import { clubName, sectionEyebrowClass, u16TravelApplicationUrl } from "@/lib/site";

export function Hero() {
  return (
    <section className="hero relative flex min-h-[min(100svh,56rem)] flex-col justify-center overflow-hidden bg-cream px-6 pb-16 pt-24 md:pb-20">
      <div className="relative z-10 mx-auto grid w-full max-w-[932px] items-center gap-12 sm:gap-14 md:grid-cols-[1fr_1.1fr] md:gap-16">
        <div className="order-2 text-center md:order-1 md:text-left">
          <p className={`hero-line hero-line-1 mb-5 ${sectionEyebrowClass}`}>
            {clubName}
          </p>
          <h1 className="hero-line hero-line-2 font-bold leading-[0.9] tracking-[-0.05em] text-ink-soft">
            <span className="block text-[64px] sm:text-[96px] lg:text-[112px]">
              2027
            </span>
            <span className="mt-2 block text-[40px] sm:text-[56px] lg:text-[64px]">
              club season
            </span>
          </h1>
          <p className="hero-line hero-line-5 mx-auto mt-6 max-w-sm text-balance text-[20px] font-medium leading-8 tracking-[-0.02em] text-ink/70 sm:text-[24px] sm:leading-9 md:mx-0 md:mt-8">
            Developing youth for athletic performance.
          </p>
          <div className="hero-line hero-line-5 mt-8 md:mt-10">
            <ClinicCta href={u16TravelApplicationUrl} external>
              U16 travel team application
            </ClinicCta>
          </div>
        </div>

        <div className="relative order-1 mx-auto w-full max-w-[360px] sm:max-w-[440px] md:order-2 md:max-w-[520px]">
          <div className="hero-stage" aria-hidden="true">
            <div className="hero-glow hero-glow-pink" />
            <div className="hero-glow hero-glow-blue" />
          </div>
          <Image
            src="/supernova-logo.png"
            alt={clubName}
            width={1049}
            height={264}
            sizes="(min-width: 768px) 520px, 90vw"
            priority
            className="hero-logo relative z-10 h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
