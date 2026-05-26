import { cn } from "@/lib/utils";

interface PCCLogoProps {
  className?: string;
  variant?: "light" | "dark";
}

export default function PCCLogo({ className, variant = "light" }: PCCLogoProps) {
  return (
    <div className="inline-flex items-center justify-center shrink-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logos/logo.png"
        alt="Preferred Concrete Construction, Inc."
        className={cn("w-auto object-contain", className)}
      />
    </div>
  );
}
