import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace signCarbonChainAttestation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationId: {
      displayName: 'AttestationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    attestationStatus: {
      displayName: 'AttestationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    attestedAt: {
      displayName: 'AttestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    carbonSourceProvenance: {
      displayName: 'CarbonSourceProvenance';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    greenHydrogenCertified: {
      displayName: 'GreenHydrogenCertified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    religiousCorpSignatory: {
      displayName: 'ReligiousCorpSignatory';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a religious-corp attestation for a batch, verifying green-H₂ certification and DAC-CO₂ provenance, updating attestationStatus to approved and stamping attestedAt.
   */
  export interface Params {
    readonly attestationId: ActionParam.PrimitiveType<'string'>;

    readonly attestationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly attestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly carbonSourceProvenance: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly greenHydrogenCertified: ActionParam.PrimitiveType<'boolean'>;

    readonly religiousCorpSignatory?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a religious-corp attestation for a batch, verifying green-H₂ certification and DAC-CO₂ provenance, updating attestationStatus to approved and stamping attestedAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: signCarbonChainAttestation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<signCarbonChainAttestation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a religious-corp attestation for a batch, verifying green-H₂ certification and DAC-CO₂ provenance, updating attestationStatus to approved and stamping attestedAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationId
 * @param {ActionParam.PrimitiveType<"string">} [attestationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [attestedAt]
 * @param {ActionParam.PrimitiveType<"string">} carbonSourceProvenance
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} greenHydrogenCertified
 * @param {ActionParam.PrimitiveType<"string">} [religiousCorpSignatory]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface signCarbonChainAttestation extends ActionDefinition<signCarbonChainAttestation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'signCarbonChainAttestation';
    description: 'Records a religious-corp attestation for a batch, verifying green-H₂ certification and DAC-CO₂ provenance, updating attestationStatus to approved and stamping attestedAt.';
    displayName: 'Sign Carbon Chain-of-Custody Attestation';
    modifiedEntities: {
      CarbonChainAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: signCarbonChainAttestation.ParamsDefinition;
    rid: 'ri.action.sign-carbon-chain-attestation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sign-carbon-chain-attestation';

    signatures: signCarbonChainAttestation.Signatures;
  };
  apiName: 'signCarbonChainAttestation';
  type: 'action';
  unsanitizedApiName: 'sign-carbon-chain-attestation';
  osdkMetadata: typeof $osdkMetadata;
}

export const signCarbonChainAttestation: signCarbonChainAttestation = {
  apiName: 'signCarbonChainAttestation',
  type: 'action',
  unsanitizedApiName: 'sign-carbon-chain-attestation',
  osdkMetadata: $osdkMetadata,
};
