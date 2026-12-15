import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveDeconstructionReview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalystRecoveryRef: {
      displayName: 'CatalystRecoveryRef';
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
    emissionsAuditRef: {
      displayName: 'EmissionsAuditRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    reviewApproved: {
      displayName: 'ReviewApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reviewTimestamp: {
      displayName: 'ReviewTimestamp';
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
   * Approves a silent deconstruction review after validating catalyst recovery and emissions audit compliance.
   */
  export interface Params {
    readonly catalystRecoveryRef: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emissionsAuditRef: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reviewApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reviewTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a silent deconstruction review after validating catalyst recovery and emissions audit compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveDeconstructionReview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveDeconstructionReview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a silent deconstruction review after validating catalyst recovery and emissions audit compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} catalystRecoveryRef
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} emissionsAuditRef
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [reviewApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} reviewTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveDeconstructionReview extends ActionDefinition<approveDeconstructionReview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveDeconstructionReview';
    description: 'Approves a silent deconstruction review after validating catalyst recovery and emissions audit compliance.';
    displayName: 'Approve Deconstruction Review';
    modifiedEntities: {
      SilenDeconstructionReview: {
        created: true;
        modified: false;
      };
    };
    parameters: approveDeconstructionReview.ParamsDefinition;
    rid: 'ri.action.approve-deconstruction-review';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-deconstruction-review';

    signatures: approveDeconstructionReview.Signatures;
  };
  apiName: 'approveDeconstructionReview';
  type: 'action';
  unsanitizedApiName: 'approve-deconstruction-review';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveDeconstructionReview: approveDeconstructionReview = {
  apiName: 'approveDeconstructionReview',
  type: 'action',
  unsanitizedApiName: 'approve-deconstruction-review',
  osdkMetadata: $osdkMetadata,
};
