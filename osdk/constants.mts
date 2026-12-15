export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2412" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-241-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.financialinvestmentadvisory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2412" as const;
export const ONTOLOGY_DISPLAY_NAME = "Financial Advisory Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent financial and investment advisory practice managing advisory records, document handling, and governor-gated decision workflows under ISCO-08 code 2412." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/financial-investment-advisory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AdvisoryEngagement": "engagementId",
  "AdvisoryRecord": "recordId",
  "GovernorDecision": "decisionId",
  "DocumentHandlingTask": "taskId",
  "SuitabilityAssessment": "assessmentId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "open-engagement": {
    "objectType": "AdvisoryEngagement",
    "primaryKey": "engagementId"
  },
  "archive-record": {
    "objectType": "AdvisoryRecord",
    "primaryKey": "recordId"
  },
  "request-governor-approval": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "execute-document-task": {
    "objectType": "DocumentHandlingTask",
    "primaryKey": "taskId"
  },
  "seal-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
