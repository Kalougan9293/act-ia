import Image from "next/image";

const PARTNER = {
  name: "Data Privacy Professionals",
  href: "https://www.dataprivacy.pro/",
  logo: "/partners/data-privacy-professionals-white.png",
  width: 720,
  height: 550,
} as const;

export default function PartnerMark() {
  return (
    <div className="mt-5 flex flex-col items-center gap-2 border-t border-slate-800 pt-5">
      <p className="text-xs text-slate-500">Partenaire</p>
      <a
        href={PARTNER.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Data Privacy Professionals"
        className="rounded-md opacity-90 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
      >
        <Image
          src={PARTNER.logo}
          alt={PARTNER.name}
          width={PARTNER.width}
          height={PARTNER.height}
          className="h-24 w-auto sm:h-28"
        />
      </a>
    </div>
  );
}
