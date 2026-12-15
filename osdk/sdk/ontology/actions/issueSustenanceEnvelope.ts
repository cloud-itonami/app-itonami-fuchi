import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueSustenanceEnvelope {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocationAmount: {
      displayName: 'AllocationAmount';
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
    dryRunStatus: {
      displayName: 'DryRunStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    envelopeType: {
      displayName: 'EnvelopeType';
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
    issuedTimestamp: {
      displayName: 'IssuedTimestamp';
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
   * Issue a new in-kind sustenance envelope (扶持米) as a dry-run allocation plan for a maintainer.
   */
  export interface Params {
    readonly allocationAmount: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dryRunStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly envelopeType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issue a new in-kind sustenance envelope (扶持米) as a dry-run allocation plan for a maintainer.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueSustenanceEnvelope.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueSustenanceEnvelope.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issue a new in-kind sustenance envelope (扶持米) as a dry-run allocation plan for a maintainer.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} allocationAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [dryRunStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} envelopeType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueSustenanceEnvelope extends ActionDefinition<issueSustenanceEnvelope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueSustenanceEnvelope';
    description: 'Issue a new in-kind sustenance envelope (扶持米) as a dry-run allocation plan for a maintainer.';
    displayName: 'Issue Sustenance Envelope';
    modifiedEntities: {
      SustenanceEnvelope: {
        created: true;
        modified: false;
      };
    };
    parameters: issueSustenanceEnvelope.ParamsDefinition;
    rid: 'ri.action.issue-sustenance-envelope';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-sustenance-envelope';

    signatures: issueSustenanceEnvelope.Signatures;
  };
  apiName: 'issueSustenanceEnvelope';
  type: 'action';
  unsanitizedApiName: 'issue-sustenance-envelope';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueSustenanceEnvelope: issueSustenanceEnvelope = {
  apiName: 'issueSustenanceEnvelope',
  type: 'action',
  unsanitizedApiName: 'issue-sustenance-envelope',
  osdkMetadata: $osdkMetadata,
};
