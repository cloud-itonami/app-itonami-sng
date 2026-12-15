import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CarbonChainAttestation } from './CarbonChainAttestation.js';
import type { SabatierReactor } from './SabatierReactor.js';
import type { SynthesisPhase } from './SynthesisPhase.js';
import type { GovernorDirective } from './GovernorDirective.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MethanationBatch {
  export type PropertyKeys =
    | 'batchCode'
    | 'co2MassKg'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'exothermicDeltaH'
    | 'governanceStatus'
    | 'hydrogenMassKg'
    | 'isBatchComplete'
    | 'reactorTemperatureCelsius'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly attestations: CarbonChainAttestation.ObjectSet;
    readonly batch: $SingleLinkAccessor<GovernorDirective>;
    readonly batches: SabatierReactor.ObjectSet;
    readonly phases: SynthesisPhase.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchCode'
     */
    readonly batchCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Co2MassKg'
     */
    readonly co2MassKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExothermicDeltaH'
     */
    readonly exothermicDeltaH: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HydrogenMassKg'
     */
    readonly hydrogenMassKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsBatchComplete'
     */
    readonly isBatchComplete: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReactorTemperatureCelsius'
     */
    readonly reactorTemperatureCelsius: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MethanationBatch, MethanationBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MethanationBatch.Props = keyof MethanationBatch.Props,
  > = $Osdk.Instance<MethanationBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MethanationBatch.Props = keyof MethanationBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MethanationBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MethanationBatch';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MethanationBatch.ObjectSet;
    props: MethanationBatch.Props;
    linksType: MethanationBatch.Links;
    strictProps: MethanationBatch.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MethanationBatch';
    description: 'A single Sabatier methanation batch record tracking the conversion of green-H₂ and DAC-CO₂ into e-methane over Ni/γ-Al₂O₃ catalyst at 250–400 °C.';
    displayName: 'Methanation Batch';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      attestations: $ObjectMetadata.Link<CarbonChainAttestation, true>;
      batch: $ObjectMetadata.Link<GovernorDirective, false>;
      batches: $ObjectMetadata.Link<SabatierReactor, true>;
      phases: $ObjectMetadata.Link<SynthesisPhase, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchCode'
       */
      batchCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Co2MassKg'
       */
      co2MassKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExothermicDeltaH'
       */
      exothermicDeltaH: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HydrogenMassKg'
       */
      hydrogenMassKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsBatchComplete'
       */
      isBatchComplete: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReactorTemperatureCelsius'
       */
      reactorTemperatureCelsius: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MethanationBatch';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MethanationBatch = {
  type: 'object',
  apiName: 'MethanationBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MethanationBatch',
  },
} satisfies MethanationBatch & { internalDoNotUseMetadata: { rid: string } } as MethanationBatch;
