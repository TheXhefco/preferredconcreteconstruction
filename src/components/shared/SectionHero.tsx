import Image from "next/image";

interface SectionHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image?: string;
  dark?: boolean;
}

export default function SectionHero({
  eyebrow,
  title,
  subtitle,
  image,
  dark = true,
}: SectionHeroProps) {
  return (
    <section
      className={`relative pt-44 pb-24 overflow-hidden ${
        dark ? "bg-pcc-black text-pcc-white" : "bg-pcc-fog text-pcc-charcoal"
      } texture-overlay`}
    >
      {/* Background image */}
      {image && (
        <div className="absolute inset-0">
          <Image
            src={image}
            alt=""
            fill
            priority
            className="object-cover opacity-20"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-pcc-black/70 to-pcc-black/90" />
        </div>
      )}

      {/* Stepped accent */}
      <div className="absolute right-0 top-0 bottom-0 opacity-[0.06] pointer-events-none overflow-hidden">
        <svg
          width="320"
          height="100%"
          viewBox="0 0 320 600"
          preserveAspectRatio="none"
          fill="none"
        >
          <rect x="160" y="400" width="160" height="200" fill="white" />
          <rect x="200" y="260" width="120" height="160" fill="white" />
          <rect x="240" y="120" width="80" height="160" fill="white" />
          <rect x="280" y="0" width="40" height="140" fill="white" />
        </svg>
      </div>

      <div className="container-pcc relative z-10">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-tight max-w-3xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className={`mt-5 text-lg max-w-xl leading-relaxed ${
              dark ? "text-pcc-silver" : "text-pcc-graphite"
            }`}
            style={{ fontFamily: "var(--font-body)" }}
          >
            {subtitle}
          </p>
        )}
        {/* Red underline accent */}
        <div className="mt-8 w-16 h-1 bg-pcc-red rounded-sm" />
      </div>
    </section>
  );
}

