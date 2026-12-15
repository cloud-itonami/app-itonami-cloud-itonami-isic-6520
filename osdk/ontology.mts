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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6520 under ADR-2608130100 and ADR-0093.",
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

export const objTreatyContract = defineObject({
  apiName: "TreatyContract",
  displayName: "Treaty Contract",
  pluralDisplayName: "Treaty Contracts",
  description: "A reinsurance treaty agreement between a ceding insurer and a reinsurer, defining risk-transfer terms, retention limits, and coverage scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    treatyCode: str(),
    cedingInsurerName: str(),
    reinsurerName: str(),
    retentionLimit: dbl(),
    coverageRatio: dbl(),
    effectiveDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClaimsRecovery = defineObject({
  apiName: "ClaimsRecovery",
  displayName: "Claims Recovery",
  pluralDisplayName: "Claims Recoverys",
  description: "A claims-recovery process instance where the reinsurer processes a loss claim against a treaty, including evidence gathering, physics measurement, and settlement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimReference: str(),
    lossAmount: dbl(),
    recoveredAmount: dbl(),
    status: str(),
    submittedAt: ts(),
    settledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiskTransferEvent = defineObject({
  apiName: "RiskTransferEvent",
  displayName: "Risk Transfer Event",
  pluralDisplayName: "Risk Transfer Events",
  description: "An individual risk-transfer event within a treaty, recording the movement of risk exposure from the ceding insurer to the reinsurer for a specific policy or portfolio.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyNumber: str(),
    riskExposure: dbl(),
    transferTimestamp: ts(),
    isFacultative: bool(),
    governorPhase: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReinsuranceGovernor = defineObject({
  apiName: "ReinsuranceGovernor",
  displayName: "Reinsurance Governor",
  pluralDisplayName: "Reinsurance Governors",
  description: "The governor actor that orchestrates the langgraph-clj StateGraph superstep loop for treaty-LLM processing, enforcing phase transitions and audit-ledger integrity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileId: str(),
    currentPhase: str(),
    checkpointId: str(),
    lastRunAt: ts(),
    isRunning: bool(),
    interruptCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicsEvidence = defineObject({
  apiName: "PhysicsEvidence",
  displayName: "Physics Evidence",
  pluralDisplayName: "Physics Evidences",
  description: "A physics-based measurement record produced by the physai_measure.py script, providing scientific evidence for claims validation and risk assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    measurementType: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    confidenceScore: dbl(),
    measuredAt: ts(),
    sourceScript: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatyLlmSession = defineObject({
  apiName: "TreatyLlmSession",
  displayName: "Treaty LLM Session",
  pluralDisplayName: "Treaty LLM Sessions",
  description: "An LLM-driven session for treaty analysis and claims processing, using the treatyllm.cljk module to interpret treaty terms and generate settlement recommendations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionPurpose: str(),
    modelIdentifier: str(),
    startedAt: ts(),
    completedAt: ts(),
    outputSummary: str(),
    requiresHumanReview: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTreatyCoversClaims = defineLink({
  apiName: "treatyCoversClaims",
  one: {
    object: objTreatyContract,
    metadata: {
      apiName: "claimsRecoveries",
      displayName: "claimsRecoveries",
      pluralDisplayName: "claimsRecoveries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClaimsRecovery,
    metadata: {
      apiName: "treatyContract",
      displayName: "treatyContract",
      pluralDisplayName: "treatyContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTreatyGovernsRiskTransfer = defineLink({
  apiName: "treatyGovernsRiskTransfer",
  one: {
    object: objTreatyContract,
    metadata: {
      apiName: "riskTransferEvents",
      displayName: "riskTransferEvents",
      pluralDisplayName: "riskTransferEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRiskTransferEvent,
    metadata: {
      apiName: "treatyContract",
      displayName: "treatyContract",
      pluralDisplayName: "treatyContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorOrchestratesSession = defineLink({
  apiName: "governorOrchestratesSession",
  one: {
    object: objReinsuranceGovernor,
    metadata: {
      apiName: "llmSessions",
      displayName: "llmSessions",
      pluralDisplayName: "llmSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatyLlmSession,
    metadata: {
      apiName: "governingGovernor",
      displayName: "governingGovernor",
      pluralDisplayName: "governingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClaimsRequireEvidence = defineLink({
  apiName: "claimsRequireEvidence",
  one: {
    object: objClaimsRecovery,
    metadata: {
      apiName: "physicsEvidences",
      displayName: "physicsEvidences",
      pluralDisplayName: "physicsEvidences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicsEvidence,
    metadata: {
      apiName: "supportingClaim",
      displayName: "supportingClaim",
      pluralDisplayName: "supportingClaim",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRiskTransferTriggersGovernor = defineLink({
  apiName: "riskTransferTriggersGovernor",
  one: {
    object: objRiskTransferEvent,
    metadata: {
      apiName: "governorRuns",
      displayName: "governorRuns",
      pluralDisplayName: "governorRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReinsuranceGovernor,
    metadata: {
      apiName: "triggeringRiskTransfer",
      displayName: "triggeringRiskTransfer",
      pluralDisplayName: "triggeringRiskTransfer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionActivateTreatyContract = defineCreateObjectAction({
  objectType: objTreatyContract,
  apiName: "activate-treaty-contract",
  displayName: "Activate Treaty Contract",
  description: "Activates a treaty contract, setting isActive to true and validating that effective and expiry dates are consistent.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    treatyCode: reqStr(),
    cedingInsurerName: reqStr(),
    reinsurerName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitClaimsRecovery = defineCreateObjectAction({
  objectType: objClaimsRecovery,
  apiName: "submit-claims-recovery",
  displayName: "Submit Claims Recovery",
  description: "Submits a new claims recovery against a treaty, setting status to pending and recording the submission timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimReference: reqStr(),
    lossAmount: reqDbl(),
    recoveredAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceGovernorPhase = defineCreateObjectAction({
  objectType: objReinsuranceGovernor,
  apiName: "advance-governor-phase",
  displayName: "Advance Governor Phase",
  description: "Advances the governor to the next superstep phase, updating currentPhase and recording the run timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileId: reqStr(),
    currentPhase: reqStr(),
    checkpointId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyPhysicsEvidence = defineCreateObjectAction({
  objectType: objPhysicsEvidence,
  apiName: "verify-physics-evidence",
  displayName: "Verify Physics Evidence",
  description: "Marks a physics evidence record as verified by confirming the confidence score exceeds the governance threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    measurementType: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteTreatyLlmSession = defineCreateObjectAction({
  objectType: objTreatyLlmSession,
  apiName: "complete-treaty-llm-session",
  displayName: "Complete Treaty LLM Session",
  description: "Completes an LLM session by setting completedAt, capturing the output summary, and determining whether human review is required.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionPurpose: reqStr(),
    modelIdentifier: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleClaimsRecovery = defineCreateObjectAction({
  objectType: objClaimsRecovery,
  apiName: "settle-claims-recovery",
  displayName: "Settle Claims Recovery",
  description: "Settles a claims recovery by recording the recovered amount, setting status to settled, and marking the settlement timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimReference: reqStr(),
    lossAmount: reqDbl(),
    recoveredAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
