import Image from "next/image";
import Breadcrumbs from "./Breadcrumbs";

interface PageBannerProps {
  title: string;
  subtitle?: string;
  description: string;
  breadcrumbItems: Array<{ label: string; href?: string }>;
  icon?: React.ReactNode;
}

export default function PageBanner({
  title,
  subtitle,
  description,
  breadcrumbItems,
  icon,
}: PageBannerProps) {
  return (
    <div className="relative w-full min-h-[520px] md:min-h-[560px] lg:min-h-[580px] overflow-hidden mb-12 flex flex-col justify-center pt-28 sm:pt-32 md:pt-36 pb-14">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/banner.png"
          alt="Umbrella Background"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/10 to-transparent" />
      </div>

      {/* Content with safe clearance below fixed navbar */}
      <div className="relative z-10 w-full">
        <div className="w-full max-w-[1408px] mx-auto px-6 md:px-12">
          <div className="max-w-3xl">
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
              <span className="font-light">
                {title.includes(" ") ? title.slice(0, title.lastIndexOf(" ")) + " " : ""}
              </span>
              <strong className="font-extrabold text-white">
                {title.includes(" ") ? title.slice(title.lastIndexOf(" ") + 1) : title}
              </strong>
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
