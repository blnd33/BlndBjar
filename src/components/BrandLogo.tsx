import Image from "next/image";

/** A brand logo on a small square plate; light logos get a white plate, the rest an asphalt one. */
export default function BrandLogo({
  src,
  alt,
  bg = "dark",
  className = "h-12 w-12 p-1.5",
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
    <span className={`grid shrink-0 place-items-center overflow-hidden rounded-[3px] ${bg === "light" ? "bg-white ring-1 ring-rule" : "bg-asphalt"} ${className}`}>
      <Image src={src} alt={alt} width={size} height={size} priority={priority} className="h-full w-full object-contain" />
    </span>
  );
}
