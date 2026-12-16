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

export const objSustenanceAllocationPlan = defineObject({
  apiName: "SustenanceAllocationPlan",
  displayName: "Sustenance Allocation Plan",
  pluralDisplayName: "Sustenance Allocation Plans",
  description: "A dry-run in-kind allocation plan computed by Fuchi for a maintainer cohort, covering sustenance, commons-asset access, and tooling/compute entitlements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planDigest: str(),
    cohortSize: int(),
    totalSustenanceUnits: dbl(),
    computeAllocationRatio: dbl(),
    isDryRun: bool(),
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

export const objRailDispatch = defineObject({
  apiName: "RailDispatch",
  displayName: "Rail Dispatch",
  pluralDisplayName: "Rail Dispatchs",
  description: "A named rail dispatch channel (e.g., Hikari, Murakumo, Warifu) that routes allocation intents to specific sustenance or compute pipelines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    railName: str(),
    dispatchCapacity: int(),
    isOperational: bool(),
    lastHealthCheck: ts(),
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

export const objDisplacementEvent = defineObject({
  apiName: "DisplacementEvent",
  displayName: "Displacement Event",
  pluralDisplayName: "Displacement Events",
  description: "A recorded displacement event tracking maintainer status changes, tenure shifts, and L0 priority-path enrollment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventCategory: str(),
    tenureScore: dbl(),
    priorityStackRank: int(),
    occurredAt: ts(),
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

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A governance decision record capturing maintainer signatures, council approvals, and execution-mode gates for allocation actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    signatureCount: int(),
    decidedAt: ts(),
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

export const objSustenanceEnvelope = defineObject({
  apiName: "SustenanceEnvelope",
  displayName: "Sustenance Envelope",
  pluralDisplayName: "Sustenance Envelopes",
  description: "An individual in-kind sustenance envelope issued to a maintainer, tracking booking state and provisioning status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    envelopeType: str(),
    quantityUnits: dbl(),
    isProvisioned: bool(),
    issuedAt: ts(),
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

export const objRoutingPlan = defineObject({
  apiName: "RoutingPlan",
  displayName: "Routing Plan",
  pluralDisplayName: "Routing Plans",
  description: "A routing plan that maps allocation intents to specific rail dispatches and sustenance envelopes, defining the delivery path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routingDigest: str(),
    hopCount: int(),
    isOfflineReady: bool(),
    lastModified: ts(),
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

export const linkPlanRoutesToRail = defineLink({
  apiName: "planRoutesToRail",
  one: {
    object: objSustenanceAllocationPlan,
    metadata: {
      apiName: "dispatches",
      displayName: "dispatches",
      pluralDisplayName: "dispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRailDispatch,
    metadata: {
      apiName: "routedPlans",
      displayName: "routedPlans",
      pluralDisplayName: "routedPlans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRailCarriesEnvelope = defineLink({
  apiName: "railCarriesEnvelope",
  one: {
    object: objRailDispatch,
    metadata: {
      apiName: "envelopes",
      displayName: "envelopes",
      pluralDisplayName: "envelopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSustenanceEnvelope,
    metadata: {
      apiName: "carryingRail",
      displayName: "carryingRail",
      pluralDisplayName: "carryingRail",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEnvelopeTriggeredDisplacement = defineLink({
  apiName: "envelopeTriggeredDisplacement",
  one: {
    object: objSustenanceEnvelope,
    metadata: {
      apiName: "displacementEvents",
      displayName: "displacementEvents",
      pluralDisplayName: "displacementEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisplacementEvent,
    metadata: {
      apiName: "triggeringEnvelope",
      displayName: "triggeringEnvelope",
      pluralDisplayName: "triggeringEnvelope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDisplacementGovernedByDecision = defineLink({
  apiName: "displacementGovernedByDecision",
  one: {
    object: objDisplacementEvent,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "governingEvent",
      displayName: "governingEvent",
      pluralDisplayName: "governingEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlanRoutedByRoutingPlan = defineLink({
  apiName: "planRoutedByRoutingPlan",
  one: {
    object: objSustenanceAllocationPlan,
    metadata: {
      apiName: "routingPlans",
      displayName: "routingPlans",
      pluralDisplayName: "routingPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoutingPlan,
    metadata: {
      apiName: "routedPlan",
      displayName: "routedPlan",
      pluralDisplayName: "routedPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "fuchiSustenanceAllocatorToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "fuchiSustenanceAllocatorGovernedRecords",
      displayName: "fuchiSustenanceAllocatorGovernedRecords",
      pluralDisplayName: "fuchiSustenanceAllocatorGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSustenanceAllocationPlan,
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
  apiName: "fuchiSustenanceAllocatorToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "fuchiSustenanceAllocatorDomainItems",
      displayName: "fuchiSustenanceAllocatorDomainItems",
      pluralDisplayName: "fuchiSustenanceAllocatorDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSustenanceAllocationPlan,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionComputeAllocationPlan = defineCreateObjectAction({
  objectType: objSustenanceAllocationPlan,
  apiName: "compute-allocation-plan",
  displayName: "Compute Allocation Plan",
  description: "Computes a new dry-run in-kind allocation plan for a maintainer cohort based on priority stack rank, tenure scores, and available rail capacity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planDigest: reqStr(),
    cohortSize: reqInt(),
    totalSustenanceUnits: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchViaRail = defineCreateObjectAction({
  objectType: objRailDispatch,
  apiName: "dispatch-via-rail",
  displayName: "Dispatch via Rail",
  description: "Routes a validated allocation plan through a named rail dispatch channel, checking operational status and capacity before dispatch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    railName: reqStr(),
    dispatchCapacity: reqInt(),
    isOperational: reqBool(),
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
  description: "Records a displacement event (enrollment, tenure shift, or L0 priority change) and updates the priority stack accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventCategory: reqStr(),
    tenureScore: reqDbl(),
    priorityStackRank: reqInt(),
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
  description: "Records a governance decision with execution-mode gate, collects maintainer signatures, and sets the egress posture flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    signatureCount: reqInt(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProvisionSustenanceEnvelope = defineCreateObjectAction({
  objectType: objSustenanceEnvelope,
  apiName: "provision-sustenance-envelope",
  displayName: "Provision Sustenance Envelope",
  description: "Provisions a sustenance envelope to a maintainer, transitioning it from issued to provisioned state with audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    envelopeType: reqStr(),
    quantityUnits: reqDbl(),
    isProvisioned: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
