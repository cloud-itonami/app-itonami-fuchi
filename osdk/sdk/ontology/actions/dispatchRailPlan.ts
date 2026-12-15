import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchRailPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchTimestamp: {
      displayName: 'DispatchTimestamp';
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
    offlineReady: {
      displayName: 'OfflineReady';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    priorityRank: {
      displayName: 'PriorityRank';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    railName: {
      displayName: 'RailName';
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
   * Create or update a rail dispatch plan to route resources along a named rail (hikari, murakumo, warifu, mitsuho, care-iyashi, okaimono, housing-commons).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly offlineReady?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly priorityRank: ActionParam.PrimitiveType<'integer'>;

    readonly railName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a rail dispatch plan to route resources along a named rail (hikari, murakumo, warifu, mitsuho, care-iyashi, okaimono, housing-commons).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchRailPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchRailPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a rail dispatch plan to route resources along a named rail (hikari, murakumo, warifu, mitsuho, care-iyashi, okaimono, housing-commons).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [offlineReady]
 * @param {ActionParam.PrimitiveType<"integer">} priorityRank
 * @param {ActionParam.PrimitiveType<"string">} railName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchRailPlan extends ActionDefinition<dispatchRailPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchRailPlan';
    description: 'Create or update a rail dispatch plan to route resources along a named rail (hikari, murakumo, warifu, mitsuho, care-iyashi, okaimono, housing-commons).';
    displayName: 'Dispatch Rail Plan';
    modifiedEntities: {
      RailDispatchPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchRailPlan.ParamsDefinition;
    rid: 'ri.action.dispatch-rail-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-rail-plan';

    signatures: dispatchRailPlan.Signatures;
  };
  apiName: 'dispatchRailPlan';
  type: 'action';
  unsanitizedApiName: 'dispatch-rail-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchRailPlan: dispatchRailPlan = {
  apiName: 'dispatchRailPlan',
  type: 'action',
  unsanitizedApiName: 'dispatch-rail-plan',
  osdkMetadata: $osdkMetadata,
};
