"use client";

import Link from "next/link";
import { Phone, FileText } from "lucide-react";
import { SITE } from "@/lib/constants";

export default function MobileBar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-999 lg:hidden bg-pcc-charcoal border-t border-pcc-graphite/50 flex"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a
        href={`tel:${SITE.phone.replace(/[^0-9]/g, "")}`}
        className="flex-1 flex items-center justify-center gap-2 py-4 text-pcc-silver hover:text-pcc-white hover:bg-pcc-graphite/30 transition-colors duration-200 border-r border-pcc-graphite/50"
      >
        <Phone className="w-5 h-5" strokeWidth={1.5} />
        <span
          className="text-sm font-medium uppercase tracking-wider"
          style={{ fontFamily: "var(--font-label)" }}
        >
          Call Us
        </span>
      </a>
      <Link
        href="/contact"
        className="flex-1 flex items-center justify-center gap-2 py-4 bg-pcc-red text-pcc-white hover:bg-pcc-red-dark transition-colors duration-200"
      >
        <FileText className="w-5 h-5" strokeWidth={1.5} />
        <span
          className="text-sm font-medium uppercase tracking-wider"
          style={{ fontFamily: "var(--font-label)" }}
        >
          Free Estimate
        </span>
      </Link>
    </div>
  );
}

