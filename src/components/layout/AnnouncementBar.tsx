import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <div className="border-b border-white/10 bg-[#141815] text-[#F7F4EC]">
      <div className="container flex min-h-9 items-center justify-center gap-2.5 py-1.5 text-center text-[11px] font-bold uppercase tracking-[0.16em]">
        <span
          aria-hidden="true"
          className="hidden h-1.5 w-1.5 rounded-full bg-[#C8EB78] sm:inline-block"
        />
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 transition-colors hover:text-[#C8EB78]"
        >
          <span>A better routine starts with better oral care</span>
          <ArrowRight size={13} className="text-[#C8EB78]" />
        </Link>
      </div>
    </div>
  );
}
