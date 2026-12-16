import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeMethanationBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchCode: {
      displayName: 'BatchCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ch4OutputKg: {
      displayName: 'Ch4OutputKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    co2InputKg: {
      displayName: 'Co2InputKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    h2InputKg: {
      displayName: 'H2InputKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    initiatedAt: {
      displayName: 'InitiatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
   * Mark a methanation batch as completed and record CH₄ output.
   */
  export interface Params {
    readonly batchCode: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ch4OutputKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly co2InputKg: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly h2InputKg: ActionParam.PrimitiveType<'double'>;

    readonly initiatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a methanation batch as completed and record CH₄ output.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeMethanationBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeMethanationBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a methanation batch as completed and record CH₄ output.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchCode
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} [ch4OutputKg]
 * @param {ActionParam.PrimitiveType<"double">} co2InputKg
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} h2InputKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [initiatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeMethanationBatch extends ActionDefinition<completeMethanationBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeMethanationBatch';
    description: 'Mark a methanation batch as completed and record CH₄ output.';
    displayName: 'Complete Methanation Batch';
    modifiedEntities: {
      MethanationBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: completeMethanationBatch.ParamsDefinition;
    rid: 'ri.action.complete-methanation-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-methanation-batch';

    signatures: completeMethanationBatch.Signatures;
  };
  apiName: 'completeMethanationBatch';
  type: 'action';
  unsanitizedApiName: 'complete-methanation-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeMethanationBatch: completeMethanationBatch = {
  apiName: 'completeMethanationBatch',
  type: 'action',
  unsanitizedApiName: 'complete-methanation-batch',
  osdkMetadata: $osdkMetadata,
};
