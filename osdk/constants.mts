export const REPO_FULL_NAME = "cloud-itonami/app-itonami-fuchi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-fuchi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fuchisustenanceallocator" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiFuchi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fuchi Maintainer Sustenance Allocator" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the fuchi (扶持) redistribution organ that computes and routes in-kind sustenance, commons-asset access, and tooling/compute plans to maintainers (信者) of the Tamaki artificial orga" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fuchi-sustenance-allocator-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MaintainerShinsha": "entityId",
  "SustenanceEnvelope": "entityId",
  "RailDispatchPlan": "entityId",
  "DisplacementEvent": "entityId",
  "AllocationIntent": "entityId",
  "GovernanceDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "enroll-shinsha": {
    "objectType": "MaintainerShinsha",
    "primaryKey": "entityId"
  },
  "issue-sustenance-envelope": {
    "objectType": "SustenanceEnvelope",
    "primaryKey": "entityId"
  },
  "dispatch-rail-plan": {
    "objectType": "RailDispatchPlan",
    "primaryKey": "entityId"
  },
  "record-displacement-event": {
    "objectType": "DisplacementEvent",
    "primaryKey": "entityId"
  },
  "approve-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "submit-allocation-intent": {
    "objectType": "AllocationIntent",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
