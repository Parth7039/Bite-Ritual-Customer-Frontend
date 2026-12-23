import { cn } from "@/lib/utils";

type CategoryVisualProps = {
  category?: string;
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

function CategoryArtwork({ category }: { category?: string }) {
  switch (category) {
    case "toothpaste":
      return (
        <svg
          viewBox="0 0 120 120"
          className="h-24 w-24 text-[#164E41]"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="30"
            y="28"
            width="60"
            height="72"
            rx="14"
            fill="#164E41"
          />
          <rect
            x="36"
            y="18"
            width="48"
            height="14"
            rx="5"
            fill="#141815"
          />
          <rect
            x="38"
            y="46"
            width="44"
            height="36"
            rx="6"
            fill="#F7F4EC"
          />
          <circle cx="52" cy="64" r="6" fill="#C8EB78" />
          <circle cx="68" cy="64" r="6" fill="#164E41" />
        </svg>
      );
    case "toothbrush":
      return (
        <svg
          viewBox="0 0 120 120"
          className="h-24 w-24"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="52"
            y="16"
            width="16"
            height="88"
            rx="8"
            fill="#D8A84E"
          />
          <rect
            x="40"
            y="22"
            width="14"
            height="26"
            rx="4"
            fill="#164E41"
          />
          <path
            d="M42 28H50M42 35H50M42 42H50"
            stroke="#C8EB78"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "tongue-care":
      return (
        <svg
          viewBox="0 0 120 120"
          className="h-24 w-24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M36 96V48C36 30.3269 46.7452 20 60 20C73.2548 20 84 30.3269 84 48V96"
            stroke="#164E41"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="36" cy="96" r="6" fill="#C8EB78" stroke="#141815" strokeWidth="2.5" />
          <circle cx="84" cy="96" r="6" fill="#C8EB78" stroke="#141815" strokeWidth="2.5" />
        </svg>
      );
    default:
      return (
        <svg
          viewBox="0 0 120 120"
          className="h-24 w-24"
          fill="none"
          aria-hidden="true"
        >
          <rect x="22" y="34" width="38" height="54" rx="10" fill="#164E41" />
          <rect x="64" y="26" width="34" height="62" rx="10" fill="#141815" />
          <circle cx="41" cy="61" r="9" fill="#C8EB78" />
          <circle cx="81" cy="57" r="7" fill="#D8A84E" />
        </svg>
      );
  }
}

export function ProductStudioVisual({
  category,
  name,
  size = "md",
  className,
}: CategoryVisualProps) {
  const frameSize =
    size === "lg"
      ? "h-72 w-56 p-6"
      : size === "sm"
        ? "h-44 w-32 p-3.5"
        : "h-56 w-40 p-4";

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-between rounded-2xl border border-[#164E41]/25 bg-[#FCFAF4] shadow-[0_22px_45px_-22px_rgba(20,24,21,0.38)] transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:rotate-1",
        frameSize,
        className
      )}
    >
      <div className="flex w-full items-center justify-between border-b border-[#E5E2D8] pb-2">
        <span className="text-[8px] font-extrabold tracking-[0.22em] text-[#164E41]">
          BITE RITUAL
        </span>
        <span className="h-2 w-2 rounded-full bg-[#C8EB78] ring-1 ring-[#164E41]/25" />
      </div>

      <div className="flex flex-1 items-center justify-center">
        <CategoryArtwork category={category} />
      </div>

      <div className="w-full text-center">
        <p className="line-clamp-2 font-display text-sm font-bold leading-tight text-[#171B18]">
          {name}
        </p>
      </div>
    </div>
  );
}
