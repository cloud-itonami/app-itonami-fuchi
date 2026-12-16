<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-fuchi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-fuchi-v1`
- **Display Name**: Fuchi Sustenance Allocation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `fuchiSustenanceAllocatorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `fuchiSustenanceAllocatorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SustenanceAllocationPlan` (PK: `entityId`) — A dry-run in-kind allocation plan computed by Fuchi for a maintainer cohort, covering sustenance, commons-asset access, and tooling/compute entitlements.
- `RailDispatch` (PK: `entityId`) — A named rail dispatch channel (e.g., Hikari, Murakumo, Warifu) that routes allocation intents to specific sustenance or compute pipelines.
- `DisplacementEvent` (PK: `entityId`) — A recorded displacement event tracking maintainer status changes, tenure shifts, and L0 priority-path enrollment.
- `GovernanceDecision` (PK: `entityId`) — A governance decision record capturing maintainer signatures, council approvals, and execution-mode gates for allocation actions.
- `SustenanceEnvelope` (PK: `entityId`) — An individual in-kind sustenance envelope issued to a maintainer, tracking booking state and provisioning status.
- `RoutingPlan` (PK: `entityId`) — A routing plan that maps allocation intents to specific rail dispatches and sustenance envelopes, defining the delivery path.
