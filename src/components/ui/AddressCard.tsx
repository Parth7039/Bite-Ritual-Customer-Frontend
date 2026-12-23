import type { ReactNode } from "react";
import type { CustomerAddress } from "@/services/accountService";
import { cn } from "@/lib/utils";
import { Badge } from "./Badge";

export function AddressCard({
  address,
  selected,
  onSelect,
  actions,
  rightIndicator,
  className,
}: {
  address: CustomerAddress;
  selected?: boolean;
  onSelect?: () => void;
  actions?: ReactNode;
  rightIndicator?: ReactNode;
  className?: string;
}) {
  const content = (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-semibold text-[#292D29]">{address.fullName}</p>
          {address.isDefault && <Badge variant="sage">Default</Badge>}
        </div>

        <p className="mt-2.5 text-sm leading-6 text-[#6A7068]">
          {address.addressLine1}
          {address.addressLine2 && `, ${address.addressLine2}`}
          <br />
          {address.city}, {address.state} - {address.postalCode}
          <br />
          {address.country}
        </p>

        <p className="mt-2 text-xs font-medium tracking-wide text-[#292D29]">
          Phone: <span className="text-[#6A7068]">{address.phone}</span>
        </p>
      </div>

      {rightIndicator}
    </div>
  );

  if (onSelect) {
    return (
      <button
        type="button"
        onClick={onSelect}
        className={cn(
          "w-full rounded-2xl border p-5 text-left transition-all duration-200",
          selected
            ? "border-[#164E41] bg-[#F4F8F2] shadow-xs ring-1 ring-[#164E41]/15"
            : "border-[#E5E2D8] bg-white hover:border-[#B9CAB4]",
          className
        )}
      >
        {content}
      </button>
    );
  }

  return (
    <article
      className={cn(
        "rounded-2xl border border-[#E5E2D8] bg-[#FFFDF6] p-5 transition-colors",
        className
      )}
    >
      {content}
      {actions && (
        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#ECE9DF] pt-4">
          {actions}
        </div>
      )}
    </article>
  );
}
