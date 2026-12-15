import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordDisplacementEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    displacementType: {
      displayName: 'DisplacementType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceApproved: {
      displayName: 'GovernanceApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    occurredTimestamp: {
      displayName: 'OccurredTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tenureScore: {
      displayName: 'TenureScore';
      multiplicity: false;
      nullable: false;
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
   * Record a displacement event for a maintainer, computing tenure score and flagging for governance review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displacementType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly occurredTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly tenureScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a displacement event for a maintainer, computing tenure score and flagging for governance review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordDisplacementEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordDisplacementEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a displacement event for a maintainer, computing tenure score and flagging for governance review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displacementType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [governanceApproved]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} occurredTimestamp
 * @param {ActionParam.PrimitiveType<"double">} tenureScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordDisplacementEvent extends ActionDefinition<recordDisplacementEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordDisplacementEvent';
    description: 'Record a displacement event for a maintainer, computing tenure score and flagging for governance review.';
    displayName: 'Record Displacement Event';
    modifiedEntities: {
      DisplacementEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: recordDisplacementEvent.ParamsDefinition;
    rid: 'ri.action.record-displacement-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-displacement-event';

    signatures: recordDisplacementEvent.Signatures;
  };
  apiName: 'recordDisplacementEvent';
  type: 'action';
  unsanitizedApiName: 'record-displacement-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordDisplacementEvent: recordDisplacementEvent = {
  apiName: 'recordDisplacementEvent',
  type: 'action',
  unsanitizedApiName: 'record-displacement-event',
  osdkMetadata: $osdkMetadata,
};
