"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Modal({
  open,
  onClose,
  title,
  eyebrow,
  children,
  maxWidth = "max-w-lg",
  disableClose = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  children: ReactNode;
  maxWidth?: string;
  disableClose?: boolean;
}) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !disableClose) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose, disableClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              if (!disableClose) onClose();
            }}
            className="fixed inset-0 bg-[#141815]/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "relative z-10 max-h-[90vh] w-full overflow-y-auto rounded-2xl border border-[#DCD8CC] bg-[#FCFAF4] p-6 shadow-2xl sm:p-8",
              maxWidth
            )}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E7E3D7] pb-4">
              <div>
                {eyebrow && <p className="section-label mb-1.5">{eyebrow}</p>}
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#171B18] sm:text-3xl">
                  {title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                disabled={disableClose}
                aria-label="Close modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DCD8CC] bg-white text-[#171B18] transition hover:border-[#141815] hover:bg-[#141815] hover:text-white disabled:opacity-40"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-6">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
