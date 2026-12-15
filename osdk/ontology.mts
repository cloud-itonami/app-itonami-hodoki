import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-hodoki under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objElvIntakeRecord = defineObject({
  apiName: "ElvIntakeRecord",
  displayName: "ELV Intake Record",
  pluralDisplayName: "ELV Intake Records",
  description: "Tracks an end-of-life vehicle arriving at the disassembly facility, including VIN, model year, and intake audit status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vin: str(),
    modelYear: int(),
    intakeTimestamp: ts(),
    intakeAuditPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDepollutionAttestation = defineObject({
  apiName: "DepollutionAttestation",
  displayName: "Depollution Attestation",
  pluralDisplayName: "Depollution Attestations",
  description: "Certifies that hazardous materials (F-gas, fluids, batteries) have been removed and captured per regulatory thresholds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fgasCaptureRate: dbl(),
    pgmYieldRate: dbl(),
    attestationTimestamp: ts(),
    batteryHandlingRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPartsHarvestCatalog = defineObject({
  apiName: "PartsHarvestCatalog",
  displayName: "Parts Harvest Catalog",
  pluralDisplayName: "Parts Harvest Catalogs",
  description: "Right-to-repair parts catalog documenting harvested components, condition, and provenance for circular economy reuse.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    partCategory: str(),
    conditionGrade: str(),
    harvestTimestamp: ts(),
    provenanceBinderRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShredOutputAttestation = defineObject({
  apiName: "ShredOutputAttestation",
  displayName: "Shred Output Attestation",
  pluralDisplayName: "Shred Output Attestations",
  description: "Certifies the output of the shredding process, including material recovery rate and sorted fraction composition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialRecoveryRate: dbl(),
    shredTimestamp: ts(),
    bodyShredRef: str(),
    seatTextileRecovered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataWipeAttestation = defineObject({
  apiName: "DataWipeAttestation",
  displayName: "Data Wipe Attestation",
  pluralDisplayName: "Data Wipe Attestations",
  description: "Mandatory attestation that all onboard data (ECU, infotainment, telematics) has been securely wiped per religious-corp-ised data governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    wipeMethod: str(),
    wipeTimestamp: ts(),
    wipeVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenDeconstructionReview = defineObject({
  apiName: "SilenDeconstructionReview",
  displayName: "Silent Deconstruction Review",
  pluralDisplayName: "Silent Deconstruction Reviews",
  description: "Review record for silent (non-visible) deconstruction steps including catalyst recovery and emissions audit compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    catalystRecoveryRef: str(),
    emissionsAuditRef: str(),
    reviewTimestamp: ts(),
    reviewApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkElvIntakeToDepollution = defineLink({
  apiName: "elvIntakeToDepollution",
  one: {
    object: objElvIntakeRecord,
    metadata: {
      apiName: "depollutionAttestations",
      displayName: "depollutionAttestations",
      pluralDisplayName: "depollutionAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDepollutionAttestation,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDepollutionToPartsHarvest = defineLink({
  apiName: "depollutionToPartsHarvest",
  one: {
    object: objDepollutionAttestation,
    metadata: {
      apiName: "harvestCatalogEntries",
      displayName: "harvestCatalogEntries",
      pluralDisplayName: "harvestCatalogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartsHarvestCatalog,
    metadata: {
      apiName: "depollutionAttestation",
      displayName: "depollutionAttestation",
      pluralDisplayName: "depollutionAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPartsHarvestToShred = defineLink({
  apiName: "partsHarvestToShred",
  one: {
    object: objPartsHarvestCatalog,
    metadata: {
      apiName: "shredAttestations",
      displayName: "shredAttestations",
      pluralDisplayName: "shredAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShredOutputAttestation,
    metadata: {
      apiName: "harvestCatalogEntry",
      displayName: "harvestCatalogEntry",
      pluralDisplayName: "harvestCatalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkElvIntakeToDataWipe = defineLink({
  apiName: "elvIntakeToDataWipe",
  one: {
    object: objElvIntakeRecord,
    metadata: {
      apiName: "dataWipeAttestations",
      displayName: "dataWipeAttestations",
      pluralDisplayName: "dataWipeAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDataWipeAttestation,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDepollutionToDeconstructionReview = defineLink({
  apiName: "depollutionToDeconstructionReview",
  one: {
    object: objDepollutionAttestation,
    metadata: {
      apiName: "deconstructionReviews",
      displayName: "deconstructionReviews",
      pluralDisplayName: "deconstructionReviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSilenDeconstructionReview,
    metadata: {
      apiName: "depollutionAttestation",
      displayName: "depollutionAttestation",
      pluralDisplayName: "depollutionAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterElvIntake = defineCreateObjectAction({
  objectType: objElvIntakeRecord,
  apiName: "register-elv-intake",
  displayName: "Register ELV Intake",
  description: "Registers a new end-of-life vehicle into the intake system, validating VIN format and initiating the intake audit workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vin: reqStr(),
    modelYear: reqInt(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCertifyDepollution = defineCreateObjectAction({
  objectType: objDepollutionAttestation,
  apiName: "certify-depollution",
  displayName: "Certify Depollution",
  description: "Issues a depollution attestation after verifying F-gas capture ≥95%, PGM yield ≥95%, and battery handling completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fgasCaptureRate: reqDbl(),
    pgmYieldRate: reqDbl(),
    attestationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCatalogHarvestedPart = defineCreateObjectAction({
  objectType: objPartsHarvestCatalog,
  apiName: "catalog-harvested-part",
  displayName: "Catalog Harvested Part",
  description: "Adds a harvested part to the right-to-repair catalog with condition grading and provenance binder linkage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    partCategory: reqStr(),
    conditionGrade: reqStr(),
    harvestTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttestShredOutput = defineCreateObjectAction({
  objectType: objShredOutputAttestation,
  apiName: "attest-shred-output",
  displayName: "Attest Shred Output",
  description: "Certifies the shred output with material recovery rate validation (≥95%) and seat textile recovery confirmation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialRecoveryRate: reqDbl(),
    shredTimestamp: reqTs(),
    bodyShredRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteDataWipe = defineCreateObjectAction({
  objectType: objDataWipeAttestation,
  apiName: "execute-data-wipe",
  displayName: "Execute Data Wipe",
  description: "Initiates and records the mandatory data wipe procedure for onboard vehicle data systems.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    wipeMethod: reqStr(),
    wipeTimestamp: reqTs(),
    wipeVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveDeconstructionReview = defineCreateObjectAction({
  objectType: objSilenDeconstructionReview,
  apiName: "approve-deconstruction-review",
  displayName: "Approve Deconstruction Review",
  description: "Approves a silent deconstruction review after validating catalyst recovery and emissions audit compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    catalystRecoveryRef: reqStr(),
    emissionsAuditRef: reqStr(),
    reviewTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
