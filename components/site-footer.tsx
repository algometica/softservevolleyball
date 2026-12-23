import Image from "next/image";
import Link from "next/link";
import { clubName } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink">
      <div className="mx-auto flex max-w-[980px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-6 py-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Image
            src="/supernova-logo-light.png"
            alt={clubName}
            width={1049}
            height={264}
            sizes="160px"
            className="h-auto w-40"
          />
          <p className="min-w-0 text-[12px] leading-5 text-white/55">
            © {new Date().getFullYear()} {clubName}
          </p>
        </div>
        <Link
          href="/policies"
          className="text-[12px] text-white/30 transition-colors hover:text-white/60"
        >
          Policies
        </Link>
      </div>
    </footer>
  );
}
