import Image from "next/image";
import Breadcrumbs from "./Breadcrumbs";

interface PageBannerProps {
  title: string;
  subtitle?: string;
  description: string;
  breadcrumbItems: Array<{ label: string; href?: string }>;
  icon?: React.ReactNode;
  highlightText?: string;
  className?: string;
  backgroundImage?: string;
}

export default function PageBanner({
  title,
  subtitle,
  description,
  breadcrumbItems,
  icon,
  highlightText,
  className,
  backgroundImage = "/banner1.png",
}: PageBannerProps) {
  const trimmed = title.trim();
  const lastSpace = trimmed.lastIndexOf(" ");
  const hasMarginOverride = className?.includes("mb-");

  return (
    <div className={`relative w-full h-[440px] sm:h-[460px] md:h-[460px] lg:h-[480px] min-h-[440px] sm:min-h-[460px] md:min-h-[460px] lg:min-h-[480px] overflow-hidden flex flex-col justify-center pt-24 sm:pt-28 pb-8 md:pb-10 ${hasMarginOverride ? "" : "mb-[30px] lg:mb-[50px]"} ${className || ""}`}>
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={backgroundImage || "/banner1.png"}
          alt={title || "Umbrella Background"}
          fill
          className="object-cover md:object-[70%_center] xl:object-center"
          priority
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/10 to-transparent" />
      </div>

      {/* Content with safe clearance below fixed navbar */}
      <div className="relative z-10 w-full">
        <div className="w-full max-w-[1408px] mx-auto px-6 md:px-12">
          <div className="max-w-4xl">
            {/* Breadcrumbs - Positioned cleanly below the navbar */}
            <div className="mb-6 mt-1">
              <Breadcrumbs items={breadcrumbItems} variant="light" />
            </div>

            {/* Icon and Badge */}
            {/* {icon && (
              <div className="flex items-center gap-3 mb-6">
                {icon}
                <span className="text-xs font-mono tracking-[0.3em] uppercase text-white/70 font-bold">
                  {subtitle || "Jyoti Umbrella"}
                </span>
              </div>
            )} */}

            {/* Title - Managed via root .main-title typography */}
            <h1 className="main-title text-white mb-6 drop-shadow-2xl">
              {highlightText && trimmed.includes(highlightText) ? (
                <>
                  <span className="font-light">
                    {trimmed.slice(0, trimmed.indexOf(highlightText))}
                  </span>
                  <span className="font-semibold text-[#ed2891]">
                    {highlightText}
                  </span>
                  <span className="font-light">
                    {trimmed.slice(trimmed.indexOf(highlightText) + highlightText.length)}
                  </span>
                </>
              ) : (
                <>
                  <span className="font-light">
                    {lastSpace !== -1 ? trimmed.slice(0, lastSpace) + " " : ""}
                  </span>
                  <span className="font-medium ">
                    {lastSpace !== -1 ? trimmed.slice(lastSpace + 1) : trimmed}
                  </span>
                </>
              )}
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-black leading-relaxed  drop-shadow-lg max-w-2xl">
              {description}
            </p>

            {/* Decorative line */}
            <div className="mt-8 w-20 h-1 bg-gradient-to-r from-[#ed2690] to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}
