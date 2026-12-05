import Image from "next/image";

/** A brand logo in a rounded tile; light logos get a white tile, the rest a dark one. */
export default function BrandLogo({
  src,
  alt,
  bg = "dark",
  className = "h-14 w-14 rounded-2xl p-2",
  size = 64,
  priority = false,
}: {
  src: string;
  alt: string;
  bg?: "light" | "dark";
  className?: string;
  size?: number;
  priority?: boolean;
}) {
  return (
    <span className={`grid shrink-0 place-items-center overflow-hidden border ${bg === "light" ? "border-black/5 bg-white" : "border-white/10 bg-black"} ${className}`}>
      <Image src={src} alt={alt} width={size} height={size} priority={priority} className="h-full w-full object-contain" />
    </span>
  );
}
