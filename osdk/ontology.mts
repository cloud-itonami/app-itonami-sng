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

export const objSabatierReactor = defineObject({
  apiName: "SabatierReactor",
  displayName: "Sabatier Reactor",
  pluralDisplayName: "Sabatier Reactors",
  description: "Ni/γ-Al₂O₃ catalytic reactor unit operating at 250–400 °C for CO₂ methanation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reactorDesignation: str(),
    catalystMassKg: dbl(),
    operatingTemperatureCelsius: dbl(),
    isCommissioned: bool(),
    commissionedAt: ts(),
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

export const objMethanationBatch = defineObject({
  apiName: "MethanationBatch",
  displayName: "Methanation Batch",
  pluralDisplayName: "Methanation Batchs",
  description: "A single production batch of e-methane via Sabatier reaction (CO₂ + 4H₂ → CH₄ + 2H₂O).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    co2InputKg: dbl(),
    h2InputKg: dbl(),
    ch4OutputKg: dbl(),
    status: str(),
    initiatedAt: ts(),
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

export const objCarbonChainAttestation = defineObject({
  apiName: "CarbonChainAttestation",
  displayName: "Carbon Chain Attestation",
  pluralDisplayName: "Carbon Chain Attestations",
  description: "Signed attestation of carbon-chain-of-custody for a methanation batch, required before recording as e-methane.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationDigest: str(),
    greenH2Verified: bool(),
    dacCo2Verified: bool(),
    signedAt: ts(),
    signerIdentity: str(),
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

export const objGovernorDirective = defineObject({
  apiName: "GovernorDirective",
  displayName: "Governor Directive",
  pluralDisplayName: "Governor Directives",
  description: "Directive issued by the governor organism to control reactor or batch behavior.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    directiveCode: str(),
    directiveType: str(),
    issuedAt: ts(),
    isActive: bool(),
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

export const objSynthesisPhase = defineObject({
  apiName: "SynthesisPhase",
  displayName: "Synthesis Phase",
  pluralDisplayName: "Synthesis Phases",
  description: "A discrete phase within the methanation synthesis pipeline, tracked through activation and completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isActive: bool(),
    activatedAt: ts(),
    completedAt: ts(),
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

export const objEnergySubstrateGate = defineObject({
  apiName: "EnergySubstrateGate",
  displayName: "Energy Substrate Gate",
  pluralDisplayName: "Energy Substrate Gates",
  description: "D-gate control point governing energy-substrate admission for Sabatier methanation operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateCode: str(),
    admissionMode: str(),
    lastEvaluatedAt: ts(),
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

export const linkReactorProcessesBatch = defineLink({
  apiName: "reactorProcessesBatch",
  one: {
    object: objSabatierReactor,
    metadata: {
      apiName: "processedBatches",
      displayName: "processedBatches",
      pluralDisplayName: "processedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMethanationBatch,
    metadata: {
      apiName: "processingReactor",
      displayName: "processingReactor",
      pluralDisplayName: "processingReactor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchRequiresAttestation = defineLink({
  apiName: "batchRequiresAttestation",
  one: {
    object: objMethanationBatch,
    metadata: {
      apiName: "requiredAttestations",
      displayName: "requiredAttestations",
      pluralDisplayName: "requiredAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarbonChainAttestation,
    metadata: {
      apiName: "attestedBatch",
      displayName: "attestedBatch",
      pluralDisplayName: "attestedBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDirectsReactor = defineLink({
  apiName: "governorDirectsReactor",
  one: {
    object: objGovernorDirective,
    metadata: {
      apiName: "directedReactors",
      displayName: "directedReactors",
      pluralDisplayName: "directedReactors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSabatierReactor,
    metadata: {
      apiName: "directingDirective",
      displayName: "directingDirective",
      pluralDisplayName: "directingDirective",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchContainsPhase = defineLink({
  apiName: "batchContainsPhase",
  one: {
    object: objMethanationBatch,
    metadata: {
      apiName: "containedPhases",
      displayName: "containedPhases",
      pluralDisplayName: "containedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSynthesisPhase,
    metadata: {
      apiName: "containingBatch",
      displayName: "containingBatch",
      pluralDisplayName: "containingBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGateAdmitsBatch = defineLink({
  apiName: "gateAdmitsBatch",
  one: {
    object: objEnergySubstrateGate,
    metadata: {
      apiName: "admittedBatches",
      displayName: "admittedBatches",
      pluralDisplayName: "admittedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMethanationBatch,
    metadata: {
      apiName: "admittingGate",
      displayName: "admittingGate",
      pluralDisplayName: "admittingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "sngMethanationOrganismToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "sngMethanationOrganismGovernedRecords",
      displayName: "sngMethanationOrganismGovernedRecords",
      pluralDisplayName: "sngMethanationOrganismGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSabatierReactor,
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
  apiName: "sngMethanationOrganismToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "sngMethanationOrganismDomainItems",
      displayName: "sngMethanationOrganismDomainItems",
      pluralDisplayName: "sngMethanationOrganismDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSabatierReactor,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateMethanationBatch = defineCreateObjectAction({
  objectType: objMethanationBatch,
  apiName: "initiate-methanation-batch",
  displayName: "Initiate Methanation Batch",
  description: "Initiate a new Sabatier methanation batch with specified CO₂ and H₂ inputs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    co2InputKg: reqDbl(),
    h2InputKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMethanationBatch = defineCreateObjectAction({
  objectType: objMethanationBatch,
  apiName: "complete-methanation-batch",
  displayName: "Complete Methanation Batch",
  description: "Mark a methanation batch as completed and record CH₄ output.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    co2InputKg: reqDbl(),
    h2InputKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDecommissionReactor = defineCreateObjectAction({
  objectType: objSabatierReactor,
  apiName: "decommission-reactor",
  displayName: "Decommission Reactor",
  description: "Decommission a Sabatier reactor unit and revoke its production eligibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reactorDesignation: reqStr(),
    catalystMassKg: reqDbl(),
    operatingTemperatureCelsius: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernorDirective = defineCreateObjectAction({
  objectType: objGovernorDirective,
  apiName: "issue-governor-directive",
  displayName: "Issue Governor Directive",
  description: "Issue a governor directive to control reactor or batch behavior.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    directiveCode: reqStr(),
    directiveType: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSignCarbonChainAttestation = defineCreateObjectAction({
  objectType: objCarbonChainAttestation,
  apiName: "sign-carbon-chain-attestation",
  displayName: "Sign Carbon Chain Attestation",
  description: "Sign and finalize a carbon-chain-of-custody attestation for a batch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationDigest: reqStr(),
    greenH2Verified: reqBool(),
    dacCo2Verified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateSynthesisPhase = defineCreateObjectAction({
  objectType: objSynthesisPhase,
  apiName: "activate-synthesis-phase",
  displayName: "Activate Synthesis Phase",
  description: "Activate a synthesis phase within the methanation pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
