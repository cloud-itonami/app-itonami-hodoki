import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace attestShredOutput {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    outputMassKg: {
      displayName: 'OutputMassKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    recoveryRatePercent: {
      displayName: 'RecoveryRatePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    shredBatchId: {
      displayName: 'ShredBatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shredTimestamp: {
      displayName: 'ShredTimestamp';
      multiplicity: false;
      nullable: true;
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
   * Records a certified shred output attestation with batch ID, mass balance, and recovery rate.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly outputMassKg: ActionParam.PrimitiveType<'double'>;

    readonly recoveryRatePercent: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly shredBatchId: ActionParam.PrimitiveType<'string'>;

    readonly shredTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a certified shred output attestation with batch ID, mass balance, and recovery rate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: attestShredOutput.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<attestShredOutput.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a certified shred output attestation with batch ID, mass balance, and recovery rate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} outputMassKg
 * @param {ActionParam.PrimitiveType<"double">} recoveryRatePercent
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} shredBatchId
 * @param {ActionParam.PrimitiveType<"timestamp">} [shredTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface attestShredOutput extends ActionDefinition<attestShredOutput.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'attestShredOutput';
    description: 'Records a certified shred output attestation with batch ID, mass balance, and recovery rate.';
    displayName: 'Attest Shred Output';
    modifiedEntities: {
      ShredOutputAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: attestShredOutput.ParamsDefinition;
    rid: 'ri.action.attest-shred-output';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'attest-shred-output';

    signatures: attestShredOutput.Signatures;
  };
  apiName: 'attestShredOutput';
  type: 'action';
  unsanitizedApiName: 'attest-shred-output';
  osdkMetadata: typeof $osdkMetadata;
}

export const attestShredOutput: attestShredOutput = {
  apiName: 'attestShredOutput',
  type: 'action',
  unsanitizedApiName: 'attest-shred-output',
  osdkMetadata: $osdkMetadata,
};
