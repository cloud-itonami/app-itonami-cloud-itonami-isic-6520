export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6520" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-652-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.reinsurancetreatygovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6520" as const;
export const ONTOLOGY_DISPLAY_NAME = "Reinsurance Treaty & Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 6520 reinsurance operations, modelling treaty contracts, claims recovery, risk transfer, and the governor-driven superstep lifecycle that orchestrates treaty-LLM and physics-ba" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/reinsurance-treaty-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TreatyContract": "entityId",
  "ClaimsRecovery": "entityId",
  "RiskTransferEvent": "entityId",
  "ReinsuranceGovernor": "entityId",
  "PhysicsEvidence": "entityId",
  "TreatyLlmSession": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-treaty-contract": {
    "objectType": "TreatyContract",
    "primaryKey": "entityId"
  },
  "submit-claims-recovery": {
    "objectType": "ClaimsRecovery",
    "primaryKey": "entityId"
  },
  "advance-governor-phase": {
    "objectType": "ReinsuranceGovernor",
    "primaryKey": "entityId"
  },
  "verify-physics-evidence": {
    "objectType": "PhysicsEvidence",
    "primaryKey": "entityId"
  },
  "complete-treaty-llm-session": {
    "objectType": "TreatyLlmSession",
    "primaryKey": "entityId"
  },
  "settle-claims-recovery": {
    "objectType": "ClaimsRecovery",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
