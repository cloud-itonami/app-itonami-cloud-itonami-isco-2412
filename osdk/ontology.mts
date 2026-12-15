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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2412 under ADR-2608130100 and ADR-0093.",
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

export const objAdvisoryEngagement = defineObject({
  apiName: "AdvisoryEngagement",
  displayName: "Advisory Engagement",
  pluralDisplayName: "Advisory Engagements",
  description: "A formal engagement between the practice and a natural-person investor, governing the scope and duration of advisory services.",
  primaryKeyPropertyApiName: "engagementId",
  titlePropertyApiName: "engagementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    engagementId: str(),
    investorName: str(),
    engagementStart: ts(),
    engagementEnd: ts(),
    riskToleranceScore: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisoryRecord = defineObject({
  apiName: "AdvisoryRecord",
  displayName: "Advisory Record",
  pluralDisplayName: "Advisory Records",
  description: "A document or structured record produced during an advisory engagement, including recommendations, disclosures, and suitability assessments.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    recordType: str(),
    archivedAt: ts(),
    isArchived: bool(),
    documentHash: str(),
    engagementId: str(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "A decision record emitted by the FinancialAdvisoryGovernor, gating whether an advisory action may proceed, be held, or require human approval.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    decidedAt: ts(),
    confidenceScore: dbl(),
    requiresHumanApproval: bool(),
    governorVersion: str(),
    recordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentHandlingTask = defineObject({
  apiName: "DocumentHandlingTask",
  displayName: "Document Handling Task",
  pluralDisplayName: "Document Handling Tasks",
  description: "A robotics-managed task for processing, filing, or retrieving advisory documents within the secure archival system.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskType: str(),
    assignedRobotId: str(),
    startedAt: ts(),
    completedAt: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuitabilityAssessment = defineObject({
  apiName: "SuitabilityAssessment",
  displayName: "Suitability Assessment",
  pluralDisplayName: "Suitability Assessments",
  description: "A structured assessment evaluating whether an investment recommendation is suitable for a given investor based on risk tolerance, objectives, and financial situation.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    assessmentDate: ts(),
    overallSuitability: str(),
    riskMatchScore: dbl(),
    isReviewed: bool(),
    engagementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable entry in the practice's audit ledger, recording state transitions, decisions, and actions for regulatory compliance and transparency.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorId: str(),
    entryHash: str(),
    isImmutable: bool(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEngagementRecords = defineLink({
  apiName: "engagementRecords",
  one: {
    object: objAdvisoryEngagement,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisoryRecord,
    metadata: {
      apiName: "records",
      displayName: "records",
      pluralDisplayName: "records",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "engagementId",
});

export const linkEngagementAssessments = defineLink({
  apiName: "engagementAssessments",
  one: {
    object: objAdvisoryEngagement,
    metadata: {
      apiName: "engagementViaEngagementAssessments",
      displayName: "engagementViaEngagementAssessments",
      pluralDisplayName: "engagementViaEngagementAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSuitabilityAssessment,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "engagementId",
});

export const linkRecordGovernorDecisions = defineLink({
  apiName: "recordGovernorDecisions",
  one: {
    object: objAdvisoryRecord,
    metadata: {
      apiName: "record",
      displayName: "record",
      pluralDisplayName: "record",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recordId",
});

export const linkTaskHandlesRecords = defineLink({
  apiName: "taskHandlesRecords",
  one: {
    object: objDocumentHandlingTask,
    metadata: {
      apiName: "task",
      displayName: "task",
      pluralDisplayName: "task",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdvisoryRecord,
    metadata: {
      apiName: "handledRecords",
      displayName: "handledRecords",
      pluralDisplayName: "handledRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkDecisionAuditEntries = defineLink({
  apiName: "decisionAuditEntries",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const actionOpenEngagement = defineCreateObjectAction({
  objectType: objAdvisoryEngagement,
  apiName: "open-engagement",
  displayName: "Open Engagement",
  description: "Creates a new advisory engagement record, initiating the intake phase of the actor state graph.",
  status: "active",
  parameterConfiguration: {
    engagementId: reqStr(),
    investorName: reqStr(),
    engagementStart: reqTs(),
    engagementEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveRecord = defineCreateObjectAction({
  objectType: objAdvisoryRecord,
  apiName: "archive-record",
  displayName: "Archive Record",
  description: "Moves an advisory record to archival storage, triggering a document handling task for the robotic agent.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    recordType: reqStr(),
    archivedAt: reqTs(),
    isArchived: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestGovernorApproval = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "request-governor-approval",
  displayName: "Request Governor Approval",
  description: "Submits a pending advisory action to the FinancialAdvisoryGovernor for human-in-the-loop approval when the governor outcome is request-approval.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    decidedAt: reqTs(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteDocumentTask = defineCreateObjectAction({
  objectType: objDocumentHandlingTask,
  apiName: "execute-document-task",
  displayName: "Execute Document Task",
  description: "Dispatches a document handling task to the assigned robotic agent for processing within the secure archival system.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskType: reqStr(),
    assignedRobotId: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-entry",
  displayName: "Seal Audit Entry",
  description: "Applies an immutable seal to an audit ledger entry, computing its cryptographic hash and preventing further modification.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
