import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace decommissionReactor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalystType: {
      displayName: 'CatalystType';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCalibrationAt: {
      displayName: 'LastCalibrationAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operatingHours: {
      displayName: 'OperatingHours';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    reactorDesignation: {
      displayName: 'ReactorDesignation';
      multiplicity: false;
      nullable: false;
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
   * Marks a Sabatier reactor as non-operational, setting isOperational to false, and requires an open EnergySubstrateGate to be verified before decommissioning.
   */
  export interface Params {
    readonly catalystType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCalibrationAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operatingHours: ActionParam.PrimitiveType<'integer'>;

    readonly reactorDesignation: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a Sabatier reactor as non-operational, setting isOperational to false, and requires an open EnergySubstrateGate to be verified before decommissioning.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: decommissionReactor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<decommissionReactor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a Sabatier reactor as non-operational, setting isOperational to false, and requires an open EnergySubstrateGate to be verified before decommissioning.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} catalystType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCalibrationAt]
 * @param {ActionParam.PrimitiveType<"integer">} operatingHours
 * @param {ActionParam.PrimitiveType<"string">} reactorDesignation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface decommissionReactor extends ActionDefinition<decommissionReactor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'decommissionReactor';
    description: 'Marks a Sabatier reactor as non-operational, setting isOperational to false, and requires an open EnergySubstrateGate to be verified before decommissioning.';
    displayName: 'Decommission Reactor Unit';
    modifiedEntities: {
      SabatierReactor: {
        created: true;
        modified: false;
      };
    };
    parameters: decommissionReactor.ParamsDefinition;
    rid: 'ri.action.decommission-reactor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'decommission-reactor';

    signatures: decommissionReactor.Signatures;
  };
  apiName: 'decommissionReactor';
  type: 'action';
  unsanitizedApiName: 'decommission-reactor';
  osdkMetadata: typeof $osdkMetadata;
}

export const decommissionReactor: decommissionReactor = {
  apiName: 'decommissionReactor',
  type: 'action',
  unsanitizedApiName: 'decommission-reactor',
  osdkMetadata: $osdkMetadata,
};
