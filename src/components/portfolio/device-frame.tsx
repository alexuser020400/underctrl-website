import Image from "next/image";
import type { Locale, ProjectImage } from "@/content/projects/types";

type FrameProps = {
  image: ProjectImage;
  locale: Locale;
  sizes: string;
  /** Load straight away; use only for frames visible on page load. */
  eager?: boolean;
};

export function BrowserFrame({
  image,
  locale,
  sizes,
  eager,
  address,
}: FrameProps & { address: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/15 bg-[#101315] shadow-[0_40px_100px_rgba(0,0,0,0.45)] sm:rounded-2xl">
      <div
        aria-hidden="true"
        className="flex h-6 items-center gap-3 border-b border-white/10 px-3 sm:h-9 sm:px-4"
      >
        <span className="flex gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/20 sm:h-2 sm:w-2" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/20 sm:h-2 sm:w-2" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/20 sm:h-2 sm:w-2" />
        </span>
        <span className="truncate text-[0.6rem] text-[var(--foreground-secondary)] sm:text-xs">
          {address}
        </span>
      </div>
      <Image
        src={image.src}
        alt={image.alt[locale]}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        className="block h-auto w-full"
      />
    </div>
  );
}

export function PhoneFrame({ image, locale, sizes, eager }: FrameProps) {
  return (
    <div className="rounded-[14%/6.5%] border border-white/20 bg-[#101315] p-[3.5%] shadow-[0_30px_70px_rgba(0,0,0,0.5)]">
      <Image
        src={image.src}
        alt={image.alt[locale]}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        className="block h-auto w-full rounded-[11%/5%]"
      />
    </div>
  );
}
