import PortalShell from "@/app/components/layout/PortalShell";
import CompetitionCatalog from "@/app/components/lomba/CompetitionCatalog";

export default function BookmarkPage() {
  return (
    <PortalShell>
      <CompetitionCatalog mode="bookmark" />
    </PortalShell>
  );
}
