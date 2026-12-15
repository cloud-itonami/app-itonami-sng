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
    co2MassKg: {
      displayName: 'Co2MassKg';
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
    exothermicDeltaH: {
      displayName: 'ExothermicDeltaH';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hydrogenMassKg: {
      displayName: 'HydrogenMassKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isBatchComplete: {
      displayName: 'IsBatchComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reactorTemperatureCelsius: {
      displayName: 'ReactorTemperatureCelsius';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Marks a batch as complete by setting isBatchComplete to true, requiring all linked SynthesisPhases to be completed and a signed CarbonChainAttestation to exist.
   */
  export interface Params {
    readonly batchCode: ActionParam.PrimitiveType<'string'>;

    readonly co2MassKg: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exothermicDeltaH?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hydrogenMassKg: ActionParam.PrimitiveType<'double'>;

    readonly isBatchComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reactorTemperatureCelsius?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a batch as complete by setting isBatchComplete to true, requiring all linked SynthesisPhases to be completed and a signed CarbonChainAttestation to exist.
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
 * Marks a batch as complete by setting isBatchComplete to true, requiring all linked SynthesisPhases to be completed and a signed CarbonChainAttestation to exist.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchCode
 * @param {ActionParam.PrimitiveType<"double">} co2MassKg
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [exothermicDeltaH]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} hydrogenMassKg
 * @param {ActionParam.PrimitiveType<"boolean">} [isBatchComplete]
 * @param {ActionParam.PrimitiveType<"double">} [reactorTemperatureCelsius]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeMethanationBatch extends ActionDefinition<completeMethanationBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeMethanationBatch';
    description: 'Marks a batch as complete by setting isBatchComplete to true, requiring all linked SynthesisPhases to be completed and a signed CarbonChainAttestation to exist.';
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
