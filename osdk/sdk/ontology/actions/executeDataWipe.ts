import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeDataWipe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    complianceVerified: {
      displayName: 'ComplianceVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    devicesWiped: {
      displayName: 'DevicesWiped';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    wipeMethod: {
      displayName: 'WipeMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    wipeTimestamp: {
      displayName: 'WipeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Creates a data wipe attestation documenting secure erasure of onboard storage devices with compliance verification.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly complianceVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly devicesWiped: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wipeMethod: ActionParam.PrimitiveType<'string'>;

    readonly wipeTimestamp: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a data wipe attestation documenting secure erasure of onboard storage devices with compliance verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeDataWipe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeDataWipe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a data wipe attestation documenting secure erasure of onboard storage devices with compliance verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"boolean">} [complianceVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} devicesWiped
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wipeMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} wipeTimestamp
 */
export interface executeDataWipe extends ActionDefinition<executeDataWipe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeDataWipe';
    description: 'Creates a data wipe attestation documenting secure erasure of onboard storage devices with compliance verification.';
    displayName: 'Execute Data Wipe';
    modifiedEntities: {
      DataWipeAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: executeDataWipe.ParamsDefinition;
    rid: 'ri.action.execute-data-wipe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-data-wipe';

    signatures: executeDataWipe.Signatures;
  };
  apiName: 'executeDataWipe';
  type: 'action';
  unsanitizedApiName: 'execute-data-wipe';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeDataWipe: executeDataWipe = {
  apiName: 'executeDataWipe',
  type: 'action',
  unsanitizedApiName: 'execute-data-wipe',
  osdkMetadata: $osdkMetadata,
};
