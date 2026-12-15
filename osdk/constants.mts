export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sng" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sng-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sngsabatiermethanation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSng" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sabatier SNG Methanation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Closed-loop synthetic-methane manufacturing ontology governing carbon-chain-of-custody attestation for Sabatier methanation batches (CO₂ + 4 H₂ → CH₄ + 2 H₂O) per ADR-2605265900." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sng-sabatier-methanation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MethanationBatch": "entityId",
  "CarbonChainAttestation": "entityId",
  "SabatierReactor": "entityId",
  "EnergySubstrateGate": "entityId",
  "SynthesisPhase": "entityId",
  "GovernorDirective": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-methanation-batch": {
    "objectType": "MethanationBatch",
    "primaryKey": "entityId"
  },
  "sign-carbon-chain-attestation": {
    "objectType": "CarbonChainAttestation",
    "primaryKey": "entityId"
  },
  "activate-synthesis-phase": {
    "objectType": "SynthesisPhase",
    "primaryKey": "entityId"
  },
  "decommission-reactor": {
    "objectType": "SabatierReactor",
    "primaryKey": "entityId"
  },
  "issue-governor-directive": {
    "objectType": "GovernorDirective",
    "primaryKey": "entityId"
  },
  "complete-methanation-batch": {
    "objectType": "MethanationBatch",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
