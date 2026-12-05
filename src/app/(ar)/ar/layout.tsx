import "../../globals.css";
import RootShell, { buildMetadata } from "@/components/RootShell";
import { latinFonts } from "@/fonts/latin";
import { arabicFonts } from "@/fonts/arabic";

export { viewport } from "@/components/RootShell";
export const metadata = buildMetadata("ar");

export default function ArabicLayout({ children }: LayoutProps<"/ar">) {
  return (
    <RootShell lang="ar" fonts={`${latinFonts} ${arabicFonts}`}>
      {children}
    </RootShell>
  );
}
