import "../globals.css";
import RootShell, { buildMetadata } from "@/components/RootShell";
import { latinFonts } from "@/fonts/latin";

export { viewport } from "@/components/RootShell";
export const metadata = buildMetadata("en");

export default function EnglishLayout({ children }: LayoutProps<"/">) {
  return (
    <RootShell lang="en" fonts={latinFonts}>
      {children}
    </RootShell>
  );
}
