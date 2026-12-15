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
  description: "Common governed interface for cloud-itonami/app-itonami-fuchi under ADR-2608130100 and ADR-0093.",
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

export const objMaintainerShinsha = defineObject({
  apiName: "MaintainerShinsha",
  displayName: "Maintainer (信者)",
  pluralDisplayName: "Maintainer (信者)s",
  description: "A real-world maintainer who keeps etzhayyim's actors alive (business / robotics / remote-control) and is eligible for fuchi sustenance allocation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shinshaName: str(),
    actorDomain: str(),
    enrollmentTimestamp: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSustenanceEnvelope = defineObject({
  apiName: "SustenanceEnvelope",
  displayName: "Sustenance Envelope (扶持米)",
  pluralDisplayName: "Sustenance Envelope (扶持米)s",
  description: "An in-kind sustenance allocation envelope representing the feudal rice-stipend equivalent — the core unit of redistribution issued by fuchi.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    envelopeType: str(),
    allocationAmount: dbl(),
    issuedTimestamp: ts(),
    dryRunStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRailDispatchPlan = defineObject({
  apiName: "RailDispatchPlan",
  displayName: "Rail Dispatch Plan",
  pluralDisplayName: "Rail Dispatch Plans",
  description: "A routing plan that dispatches sustenance, compute, or tooling resources along a named rail (hikari, murakumo, warifu, mitsuho, care-iyashi, okaimono, housing-commons).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    railName: str(),
    dispatchTimestamp: ts(),
    priorityRank: int(),
    offlineReady: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisplacementEvent = defineObject({
  apiName: "DisplacementEvent",
  displayName: "Displacement Event",
  pluralDisplayName: "Displacement Events",
  description: "A tracked event representing a maintainer displacement — transition out of or into the fuchi allocation pool, with tenure and governance scoring.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displacementType: str(),
    tenureScore: dbl(),
    occurredTimestamp: ts(),
    governanceApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAllocationIntent = defineObject({
  apiName: "AllocationIntent",
  displayName: "Allocation Intent",
  pluralDisplayName: "Allocation Intents",
  description: "A lexicon-governed intent record expressing what sustenance or resource allocation is requested or proposed for a maintainer or rail.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    intentCategory: str(),
    requestedAmount: dbl(),
    submittedTimestamp: ts(),
    fulfilledStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A governance decision record that authorizes or rejects a fuchi allocation, displacement, or rail dispatch — the authoritative gate for all outward actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    decisionTimestamp: ts(),
    disclosureAttested: bool(),
    voteCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMaintainerSustenanceEnvelope = defineLink({
  apiName: "maintainerSustenanceEnvelope",
  one: {
    object: objMaintainerShinsha,
    metadata: {
      apiName: "sustenanceEnvelopes",
      displayName: "sustenanceEnvelopes",
      pluralDisplayName: "sustenanceEnvelopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSustenanceEnvelope,
    metadata: {
      apiName: "maintainer",
      displayName: "maintainer",
      pluralDisplayName: "maintainer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRailDispatchSustenanceEnvelope = defineLink({
  apiName: "railDispatchSustenanceEnvelope",
  one: {
    object: objRailDispatchPlan,
    metadata: {
      apiName: "dispatchedEnvelopes",
      displayName: "dispatchedEnvelopes",
      pluralDisplayName: "dispatchedEnvelopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSustenanceEnvelope,
    metadata: {
      apiName: "railPlan",
      displayName: "railPlan",
      pluralDisplayName: "railPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDisplacementMaintainer = defineLink({
  apiName: "displacementMaintainer",
  one: {
    object: objDisplacementEvent,
    metadata: {
      apiName: "displacementEvents",
      displayName: "displacementEvents",
      pluralDisplayName: "displacementEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintainerShinsha,
    metadata: {
      apiName: "maintainer",
      displayName: "maintainer",
      pluralDisplayName: "maintainer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAllocationIntentRailDispatch = defineLink({
  apiName: "allocationIntentRailDispatch",
  one: {
    object: objAllocationIntent,
    metadata: {
      apiName: "dispatchPlans",
      displayName: "dispatchPlans",
      pluralDisplayName: "dispatchPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRailDispatchPlan,
    metadata: {
      apiName: "intent",
      displayName: "intent",
      pluralDisplayName: "intent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceDecisionAllocationIntent = defineLink({
  apiName: "governanceDecisionAllocationIntent",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "governedIntents",
      displayName: "governedIntents",
      pluralDisplayName: "governedIntents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAllocationIntent,
    metadata: {
      apiName: "decision",
      displayName: "decision",
      pluralDisplayName: "decision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionEnrollShinsha = defineCreateObjectAction({
  objectType: objMaintainerShinsha,
  apiName: "enroll-shinsha",
  displayName: "Enroll Maintainer",
  description: "Enroll a new maintainer (信者) into the fuchi allocation pool, creating a maintainer record with initial eligibility flags.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shinshaName: reqStr(),
    actorDomain: reqStr(),
    enrollmentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueSustenanceEnvelope = defineCreateObjectAction({
  objectType: objSustenanceEnvelope,
  apiName: "issue-sustenance-envelope",
  displayName: "Issue Sustenance Envelope",
  description: "Issue a new in-kind sustenance envelope (扶持米) as a dry-run allocation plan for a maintainer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    envelopeType: reqStr(),
    allocationAmount: reqDbl(),
    issuedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRailPlan = defineCreateObjectAction({
  objectType: objRailDispatchPlan,
  apiName: "dispatch-rail-plan",
  displayName: "Dispatch Rail Plan",
  description: "Create or update a rail dispatch plan to route resources along a named rail (hikari, murakumo, warifu, mitsuho, care-iyashi, okaimono, housing-commons).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    railName: reqStr(),
    dispatchTimestamp: reqTs(),
    priorityRank: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDisplacementEvent = defineCreateObjectAction({
  objectType: objDisplacementEvent,
  apiName: "record-displacement-event",
  displayName: "Record Displacement Event",
  description: "Record a displacement event for a maintainer, computing tenure score and flagging for governance review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displacementType: reqStr(),
    tenureScore: reqDbl(),
    occurredTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "approve-governance-decision",
  displayName: "Approve Governance Decision",
  description: "Record a governance decision to approve or reject a pending allocation, displacement, or rail dispatch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    decisionTimestamp: reqTs(),
    disclosureAttested: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitAllocationIntent = defineCreateObjectAction({
  objectType: objAllocationIntent,
  apiName: "submit-allocation-intent",
  displayName: "Submit Allocation Intent",
  description: "Submit a new allocation intent expressing a request for sustenance, compute, housing, tooling, or liquidity resources.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    intentCategory: reqStr(),
    requestedAmount: reqDbl(),
    submittedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
