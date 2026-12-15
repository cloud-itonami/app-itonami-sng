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
  description: "Common governed interface for cloud-itonami/app-itonami-sng under ADR-2608130100 and ADR-0093.",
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

export const objMethanationBatch = defineObject({
  apiName: "MethanationBatch",
  displayName: "Methanation Batch",
  pluralDisplayName: "Methanation Batchs",
  description: "A single Sabatier methanation batch record tracking the conversion of green-H₂ and DAC-CO₂ into e-methane over Ni/γ-Al₂O₃ catalyst at 250–400 °C.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    hydrogenMassKg: dbl(),
    co2MassKg: dbl(),
    reactorTemperatureCelsius: dbl(),
    exothermicDeltaH: dbl(),
    isBatchComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCarbonChainAttestation = defineObject({
  apiName: "CarbonChainAttestation",
  displayName: "Carbon Chain-of-Custody Attestation",
  pluralDisplayName: "Carbon Chain-of-Custody Attestations",
  description: "A religious-corp attestation record that must exist before a batch may be recorded as e-methane, verifying the full carbon provenance chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationId: str(),
    carbonSourceProvenance: str(),
    greenHydrogenCertified: bool(),
    religiousCorpSignatory: str(),
    attestedAt: ts(),
    attestationStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSabatierReactor = defineObject({
  apiName: "SabatierReactor",
  displayName: "Sabatier Reactor Unit",
  pluralDisplayName: "Sabatier Reactor Units",
  description: "A physical Ni/γ-Al₂O₃ catalytic reactor unit used for Sabatier methanation, tracked as a managed asset within the SNG organism.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reactorDesignation: str(),
    catalystType: str(),
    operatingHours: int(),
    isOperational: bool(),
    lastCalibrationAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnergySubstrateGate = defineObject({
  apiName: "EnergySubstrateGate",
  displayName: "Energy Substrate D-Gate",
  pluralDisplayName: "Energy Substrate D-Gates",
  description: "A governance gate record derived from the energy-substrate D-gate lineage (ADR-2605263500) that authorizes SNG actor promotion and operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateIdentifier: str(),
    lineageOrigin: str(),
    isGateOpen: bool(),
    authorizedActorTier: str(),
    openedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSynthesisPhase = defineObject({
  apiName: "SynthesisPhase",
  displayName: "Synthesis Phase",
  pluralDisplayName: "Synthesis Phases",
  description: "A discrete phase within the SNG synthesis pipeline, tracked via the phase.kotoba module, representing a stage in the closed-loop methanation process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isPhaseActive: bool(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDirective = defineObject({
  apiName: "GovernorDirective",
  displayName: "Governor Directive",
  pluralDisplayName: "Governor Directives",
  description: "A governance directive issued by the governor.kotoba module to control SNG organism behavior, including batch authorization and attestation enforcement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    directiveCode: str(),
    directiveType: str(),
    isEnforced: bool(),
    issuedAt: ts(),
    enforcementScope: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchHasAttestation = defineLink({
  apiName: "batchHasAttestation",
  one: {
    object: objMethanationBatch,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarbonChainAttestation,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchRunsOnReactor = defineLink({
  apiName: "batchRunsOnReactor",
  one: {
    object: objMethanationBatch,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSabatierReactor,
    metadata: {
      apiName: "reactor",
      displayName: "reactor",
      pluralDisplayName: "reactor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReactorGatedBySubstrate = defineLink({
  apiName: "reactorGatedBySubstrate",
  one: {
    object: objSabatierReactor,
    metadata: {
      apiName: "reactors",
      displayName: "reactors",
      pluralDisplayName: "reactors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEnergySubstrateGate,
    metadata: {
      apiName: "gate",
      displayName: "gate",
      pluralDisplayName: "gate",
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
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSynthesisPhase,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDirectsBatch = defineLink({
  apiName: "governorDirectsBatch",
  one: {
    object: objGovernorDirective,
    metadata: {
      apiName: "directives",
      displayName: "directives",
      pluralDisplayName: "directives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMethanationBatch,
    metadata: {
      apiName: "batch",
      displayName: "batch",
      pluralDisplayName: "batch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateMethanationBatch = defineCreateObjectAction({
  objectType: objMethanationBatch,
  apiName: "initiate-methanation-batch",
  displayName: "Initiate Methanation Batch",
  description: "Creates a new methanation batch record with stoichiometric inputs calculated from target SNG mass, setting isBatchComplete to false and recording initiatedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    hydrogenMassKg: reqDbl(),
    co2MassKg: reqDbl(),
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
  displayName: "Sign Carbon Chain-of-Custody Attestation",
  description: "Records a religious-corp attestation for a batch, verifying green-H₂ certification and DAC-CO₂ provenance, updating attestationStatus to approved and stamping attestedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationId: reqStr(),
    carbonSourceProvenance: reqStr(),
    greenHydrogenCertified: reqBool(),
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
  description: "Transitions a synthesis phase to active state, setting isPhaseActive to true and recording startedAt, enforcing phaseOrder sequencing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isPhaseActive: reqBool(),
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
  displayName: "Decommission Reactor Unit",
  description: "Marks a Sabatier reactor as non-operational, setting isOperational to false, and requires an open EnergySubstrateGate to be verified before decommissioning.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reactorDesignation: reqStr(),
    catalystType: reqStr(),
    operatingHours: reqInt(),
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
  description: "Creates a new governor directive of the specified type and enforcement scope, setting isEnforced to true and recording issuedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    directiveCode: reqStr(),
    directiveType: reqStr(),
    isEnforced: reqBool(),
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
  description: "Marks a batch as complete by setting isBatchComplete to true, requiring all linked SynthesisPhases to be completed and a signed CarbonChainAttestation to exist.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    hydrogenMassKg: reqDbl(),
    co2MassKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
