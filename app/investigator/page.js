"use client";

import RoleGuard from "@/components/RoleGuard";

import InvestigatorCases from "@/components/Investigator/InvestigatorCases";
import EvidencePackUI from "@/components/EvidencePackUI";
import { generateEvidencePack } from "@/utils/evidencePack"; // ✅ correct import

import GeoAlert from "@/components/GeoAlert";

export default function InvestigatorPage() {
  const pack = generateEvidencePack("investigator");

  return (
    <RoleGuard allowedRoles={["investigator"]}>
      <div>
        <h1>Investigator Dashboard</h1>
        <InvestigatorCases />
        <EvidencePackUI role="investigator" pack={pack} />
        <GeoAlert />
      </div>
    </RoleGuard>
  );
}
