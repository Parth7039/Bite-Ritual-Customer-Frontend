
import { ArrowRight } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="bg-[#164e41] text-white">
      <div className="container flex min-h-9 items-center justify-center gap-2 text-center text-[11px] tracking-wide sm:text-xs">
        <span>
          A better routine starts with better oral care.
        </span>

        <ArrowRight size={13} />
      </div>
    </div>
  );
}
