import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objElvIntakeRecord = defineObject({
  apiName: "ElvIntakeRecord",
  displayName: "ELV Intake Record",
  pluralDisplayName: "ELV Intake Records",
  description: "Canonical registration of an end-of-life vehicle entering the disassembly facility, carrying VIN, vehicle class, and intake timestamp.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vin: str(),
    vehicleClass: str(),
    intakeTimestamp: ts(),
    depollutionRequired: bool(),
    estimatedMassKg: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDepollutionAttestation = defineObject({
  apiName: "DepollutionAttestation",
  displayName: "Depollution Attestation",
  pluralDisplayName: "Depollution Attestations",
  description: "Certified record confirming that hazardous fluids and materials have been removed from an ELV prior to shredding.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certifiedBy: str(),
    certificationTimestamp: ts(),
    fluidsRemoved: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPartsHarvestCatalog = defineObject({
  apiName: "PartsHarvestCatalog",
  displayName: "Parts Harvest Catalog",
  pluralDisplayName: "Parts Harvest Catalogs",
  description: "Inventory catalog of parts harvested from disassembled ELVs, tracking part identity, condition, and destination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    partNumber: str(),
    partCondition: str(),
    harvestTimestamp: ts(),
    harvestedMassKg: dbl(),
    rightToRepairEligible: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShredOutputAttestation = defineObject({
  apiName: "ShredOutputAttestation",
  displayName: "Shred Output Attestation",
  pluralDisplayName: "Shred Output Attestations",
  description: "Certified record of shredded ELV output, documenting mass balance and material fractions recovered.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shredBatchId: str(),
    outputMassKg: dbl(),
    recoveryRatePercent: dbl(),
    shredTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataWipeAttestation = defineObject({
  apiName: "DataWipeAttestation",
  displayName: "Data Wipe Attestation",
  pluralDisplayName: "Data Wipe Attestations",
  description: "Certified record confirming that all onboard data storage devices have been securely wiped in compliance with right-to-repair and privacy mandates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    wipeMethod: str(),
    devicesWiped: int(),
    wipeTimestamp: ts(),
    complianceVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenDeconstructionReview = defineObject({
  apiName: "SilenDeconstructionReview",
  displayName: "Silen Deconstruction Review",
  pluralDisplayName: "Silen Deconstruction Reviews",
  description: "Governance review record for deconstruction decisions, capturing reviewer identity, disposition, and regulatory compliance status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewerId: str(),
    disposition: str(),
    reviewTimestamp: ts(),
    regulatoryCompliant: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkElvIntakeHasDepollution = defineLink({
  apiName: "elvIntakeHasDepollution",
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

export const linkElvIntakeHasPartsHarvest = defineLink({
  apiName: "elvIntakeHasPartsHarvest",
  one: {
    object: objElvIntakeRecord,
    metadata: {
      apiName: "harvestedParts",
      displayName: "harvestedParts",
      pluralDisplayName: "harvestedParts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartsHarvestCatalog,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDepollutionPrecedesShred = defineLink({
  apiName: "depollutionPrecedesShred",
  one: {
    object: objDepollutionAttestation,
    metadata: {
      apiName: "shredOutputs",
      displayName: "shredOutputs",
      pluralDisplayName: "shredOutputs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShredOutputAttestation,
    metadata: {
      apiName: "depollutionAttestation",
      displayName: "depollutionAttestation",
      pluralDisplayName: "depollutionAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkElvIntakeRequiresDataWipe = defineLink({
  apiName: "elvIntakeRequiresDataWipe",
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

export const linkSilenReviewGovernsIntake = defineLink({
  apiName: "silenReviewGovernsIntake",
  one: {
    object: objSilenDeconstructionReview,
    metadata: {
      apiName: "governedIntakes",
      displayName: "governedIntakes",
      pluralDisplayName: "governedIntakes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objElvIntakeRecord,
    metadata: {
      apiName: "governingReview",
      displayName: "governingReview",
      pluralDisplayName: "governingReview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "elvDisassemblyRecoveryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "elvDisassemblyRecoveryGovernedRecords",
      displayName: "elvDisassemblyRecoveryGovernedRecords",
      pluralDisplayName: "elvDisassemblyRecoveryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objElvIntakeRecord,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "elvDisassemblyRecoveryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "elvDisassemblyRecoveryDomainItems",
      displayName: "elvDisassemblyRecoveryDomainItems",
      pluralDisplayName: "elvDisassemblyRecoveryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objElvIntakeRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterElvIntake = defineCreateObjectAction({
  objectType: objElvIntakeRecord,
  apiName: "register-elv-intake",
  displayName: "Register ELV Intake",
  description: "Registers a new end-of-life vehicle into the disassembly pipeline with VIN, vehicle class, and mass estimate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vin: reqStr(),
    vehicleClass: reqStr(),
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
  description: "Creates a certified attestation confirming hazardous fluid removal from an ELV, binding validation digest to execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certifiedBy: reqStr(),
    certificationTimestamp: reqTs(),
    fluidsRemoved: reqInt(),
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
  description: "Adds a harvested part entry to the catalog with part number, condition grade, mass, and right-to-repair eligibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    partNumber: reqStr(),
    partCondition: reqStr(),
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
  description: "Records a certified shred output attestation with batch ID, mass balance, and recovery rate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shredBatchId: reqStr(),
    outputMassKg: reqDbl(),
    recoveryRatePercent: reqDbl(),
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
  description: "Creates a data wipe attestation documenting secure erasure of onboard storage devices with compliance verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    wipeMethod: reqStr(),
    devicesWiped: reqInt(),
    wipeTimestamp: reqTs(),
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
  description: "Approves or rejects a deconstruction review, setting disposition and regulatory compliance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewerId: reqStr(),
    disposition: reqStr(),
    reviewTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
