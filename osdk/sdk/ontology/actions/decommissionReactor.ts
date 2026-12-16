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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    catalystMassKg: {
      displayName: 'CatalystMassKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    commissionedAt: {
      displayName: 'CommissionedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isCommissioned: {
      displayName: 'IsCommissioned';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operatingTemperatureCelsius: {
      displayName: 'OperatingTemperatureCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reactorDesignation: {
      displayName: 'ReactorDesignation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Decommission a Sabatier reactor unit and revoke its production eligibility.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly catalystMassKg: ActionParam.PrimitiveType<'double'>;

    readonly commissionedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCommissioned?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly operatingTemperatureCelsius: ActionParam.PrimitiveType<'double'>;

    readonly reactorDesignation: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Decommission a Sabatier reactor unit and revoke its production eligibility.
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
 * Decommission a Sabatier reactor unit and revoke its production eligibility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} catalystMassKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [commissionedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCommissioned]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} operatingTemperatureCelsius
 * @param {ActionParam.PrimitiveType<"string">} reactorDesignation
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface decommissionReactor extends ActionDefinition<decommissionReactor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'decommissionReactor';
    description: 'Decommission a Sabatier reactor unit and revoke its production eligibility.';
    displayName: 'Decommission Reactor';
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
