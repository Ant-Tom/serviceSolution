import { Cctv, CodeXml, FileSpreadsheet, Flame, Network, Phone, ScanFace, ServerCog, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  videonablyudenie: Cctv,
  skud: ScanFace,
  "okhranno-pozharnaya-signalizatsiya": Flame,
  "korporativnye-seti": Network,
  telefoniya: Phone,
  "obsluzhivanie-infrastruktury": ServerCog,
  "sovmestnaya-rabota": Users,
  "1s-predpriyatie": FileSpreadsheet,
  "web-razrabotka": CodeXml,
};

export function SolutionIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = ICONS[slug] ?? Network;
  return <Icon aria-hidden="true" strokeWidth={1.75} className={className} />;
}
