import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-2xl bg-[#EAE7DC]",
        className
      )}
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="aspect-[4/4.5] w-full rounded-3xl" />
      <Skeleton className="h-3 w-24 rounded-full" />
      <Skeleton className="h-6 w-3/4 rounded-lg" />
      <Skeleton className="h-4 w-full rounded-lg" />
      <Skeleton className="h-5 w-20 rounded-lg" />
    </div>
  );
}

export function ProductDetailsSkeleton() {
  return (
    <div className="container py-12 sm:py-16">
      <Skeleton className="mb-8 h-4 w-28 rounded-full" />
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-4">
          <Skeleton className="aspect-[4/4.5] w-full rounded-3xl" />
          <div className="grid grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="aspect-square rounded-2xl" />
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <Skeleton className="h-3 w-32 rounded-full" />
          <Skeleton className="h-12 w-4/5 rounded-xl" />
          <Skeleton className="h-20 w-full rounded-xl" />
          <Skeleton className="h-10 w-36 rounded-lg" />
          <Skeleton className="h-12 w-44 rounded-full" />
          <Skeleton className="h-14 w-full rounded-full" />
          <Skeleton className="h-24 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export function OrderListSkeleton() {
  return (
    <div className="space-y-5">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="rounded-3xl border border-[#E5E2D8] bg-white p-6"
        >
          <div className="flex flex-wrap justify-between gap-4 border-b border-[#F0EDE3] pb-5">
            <div className="space-y-2">
              <Skeleton className="h-3 w-20 rounded-full" />
              <Skeleton className="h-5 w-36 rounded-lg" />
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-7 w-24 rounded-full" />
              <Skeleton className="h-7 w-28 rounded-full" />
            </div>
          </div>
          <div className="space-y-3 py-5">
            <Skeleton className="h-12 w-full rounded-xl" />
          </div>
          <div className="flex justify-between pt-4">
            <Skeleton className="h-6 w-28 rounded-lg" />
            <Skeleton className="h-4 w-32 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function AccountSkeleton() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-3">
          <Skeleton className="h-3 w-28 rounded-full" />
          <Skeleton className="h-10 w-64 rounded-xl" />
        </div>
        <div className="flex gap-3">
          <Skeleton className="h-11 w-40 rounded-full" />
          <Skeleton className="h-11 w-28 rounded-full" />
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <Skeleton className="h-72 rounded-3xl" />
        <Skeleton className="h-96 rounded-3xl" />
      </div>
    </div>
  );
}
