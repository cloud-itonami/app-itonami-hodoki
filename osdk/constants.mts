export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hodoki" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hodoki-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.elvdisassemblyrecovery" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHodoki" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hodoki ELV Disassembly & Materials Recovery" as const;
export const ONTOLOGY_SUMMARY = "End-of-life vehicle disassembly and materials recovery ontology governing intake, depollution, parts harvest, shred, and certified data-wipe attestation across the hodoki Tier-B actor pipeline." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "elvDisassemblyRecoveryToRepositoryAnchor",
    "fromObject": "ElvIntakeRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "elvDisassemblyRecoveryToCanonicalParent",
    "fromObject": "ElvIntakeRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/elv-disassembly-recovery-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ElvIntakeRecord": "entityId",
  "DepollutionAttestation": "entityId",
  "PartsHarvestCatalog": "entityId",
  "ShredOutputAttestation": "entityId",
  "DataWipeAttestation": "entityId",
  "SilenDeconstructionReview": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-elv-intake": {
    "objectType": "ElvIntakeRecord",
    "primaryKey": "entityId"
  },
  "certify-depollution": {
    "objectType": "DepollutionAttestation",
    "primaryKey": "entityId"
  },
  "catalog-harvested-part": {
    "objectType": "PartsHarvestCatalog",
    "primaryKey": "entityId"
  },
  "attest-shred-output": {
    "objectType": "ShredOutputAttestation",
    "primaryKey": "entityId"
  },
  "execute-data-wipe": {
    "objectType": "DataWipeAttestation",
    "primaryKey": "entityId"
  },
  "approve-deconstruction-review": {
    "objectType": "SilenDeconstructionReview",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
