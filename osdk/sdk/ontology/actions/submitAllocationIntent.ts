import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitAllocationIntent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    fulfilledStatus: {
      displayName: 'FulfilledStatus';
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
    intentCategory: {
      displayName: 'IntentCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestedAmount: {
      displayName: 'RequestedAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    submittedTimestamp: {
      displayName: 'SubmittedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Submit a new allocation intent expressing a request for sustenance, compute, housing, tooling, or liquidity resources.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fulfilledStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intentCategory: ActionParam.PrimitiveType<'string'>;

    readonly requestedAmount: ActionParam.PrimitiveType<'double'>;

    readonly submittedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a new allocation intent expressing a request for sustenance, compute, housing, tooling, or liquidity resources.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitAllocationIntent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitAllocationIntent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a new allocation intent expressing a request for sustenance, compute, housing, tooling, or liquidity resources.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [fulfilledStatus]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} intentCategory
 * @param {ActionParam.PrimitiveType<"double">} requestedAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitAllocationIntent extends ActionDefinition<submitAllocationIntent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitAllocationIntent';
    description: 'Submit a new allocation intent expressing a request for sustenance, compute, housing, tooling, or liquidity resources.';
    displayName: 'Submit Allocation Intent';
    modifiedEntities: {
      AllocationIntent: {
        created: true;
        modified: false;
      };
    };
    parameters: submitAllocationIntent.ParamsDefinition;
    rid: 'ri.action.submit-allocation-intent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-allocation-intent';

    signatures: submitAllocationIntent.Signatures;
  };
  apiName: 'submitAllocationIntent';
  type: 'action';
  unsanitizedApiName: 'submit-allocation-intent';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitAllocationIntent: submitAllocationIntent = {
  apiName: 'submitAllocationIntent',
  type: 'action',
  unsanitizedApiName: 'submit-allocation-intent',
  osdkMetadata: $osdkMetadata,
};
