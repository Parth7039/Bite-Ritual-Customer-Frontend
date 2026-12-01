import { Suspense } from "react";
import OrderDetails from "@/components/orders/OrderDetails";

export default function OrderDetailsPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F7F4EC] px-5 py-20 text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#164E41] border-t-transparent" />
          <p className="mt-4 text-sm text-gray-500">
            Loading order details...
          </p>
        </main>
      }
    >
      <OrderDetails />
    </Suspense>
  );
}