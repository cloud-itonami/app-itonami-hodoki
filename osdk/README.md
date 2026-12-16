<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hodoki — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hodoki-v1`
- **Display Name**: Hodoki ELV Disassembly & Materials Recovery
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `elvDisassemblyRecoveryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `elvDisassemblyRecoveryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ElvIntakeRecord` (PK: `entityId`) — Canonical registration of an end-of-life vehicle entering the disassembly facility, carrying VIN, vehicle class, and intake timestamp.
- `DepollutionAttestation` (PK: `entityId`) — Certified record confirming that hazardous fluids and materials have been removed from an ELV prior to shredding.
- `PartsHarvestCatalog` (PK: `entityId`) — Inventory catalog of parts harvested from disassembled ELVs, tracking part identity, condition, and destination.
- `ShredOutputAttestation` (PK: `entityId`) — Certified record of shredded ELV output, documenting mass balance and material fractions recovered.
- `DataWipeAttestation` (PK: `entityId`) — Certified record confirming that all onboard data storage devices have been securely wiped in compliance with right-to-repair and privacy mandates.
- `SilenDeconstructionReview` (PK: `entityId`) — Governance review record for deconstruction decisions, capturing reviewer identity, disposition, and regulatory compliance status.
