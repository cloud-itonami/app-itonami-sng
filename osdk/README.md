<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-sng — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-sng-v1`
- **Display Name**: Sabatier SNG Methanation Ontology
- **Verification State**: `confirmed` (MethanationBatch only; the other classes stay `hypothesis`)
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `sngMethanationOrganismToRepositoryAnchor` -> `gov.RepositoryAnchor`, `sngMethanationOrganismToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SabatierReactor` (PK: `entityId`) — Ni/γ-Al₂O₃ catalytic reactor unit operating at 250–400 °C for CO₂ methanation.
- `MethanationBatch` (PK: `entityId`) — A single production batch of e-methane via Sabatier reaction (CO₂ + 4H₂ → CH₄ + 2H₂O).
- `CarbonChainAttestation` (PK: `entityId`) — Signed attestation of carbon-chain-of-custody for a methanation batch, required before recording as e-methane.
- `GovernorDirective` (PK: `entityId`) — Directive issued by the governor organism to control reactor or batch behavior.
- `SynthesisPhase` (PK: `entityId`) — A discrete phase within the methanation synthesis pipeline, tracked through activation and completion.
- `EnergySubstrateGate` (PK: `entityId`) — D-gate control point governing energy-substrate admission for Sabatier methanation operations.
