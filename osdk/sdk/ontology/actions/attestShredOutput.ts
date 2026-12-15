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
    bodyShredRef: {
      displayName: 'BodyShredRef';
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
    materialRecoveryRate: {
      displayName: 'MaterialRecoveryRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    seatTextileRecovered: {
      displayName: 'SeatTextileRecovered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shredTimestamp: {
      displayName: 'ShredTimestamp';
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
   * Certifies the shred output with material recovery rate validation (≥95%) and seat textile recovery confirmation.
   */
  export interface Params {
    readonly bodyShredRef: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly materialRecoveryRate: ActionParam.PrimitiveType<'double'>;

    readonly seatTextileRecovered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shredTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Certifies the shred output with material recovery rate validation (≥95%) and seat textile recovery confirmation.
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
 * Certifies the shred output with material recovery rate validation (≥95%) and seat textile recovery confirmation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bodyShredRef
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} materialRecoveryRate
 * @param {ActionParam.PrimitiveType<"boolean">} [seatTextileRecovered]
 * @param {ActionParam.PrimitiveType<"timestamp">} shredTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface attestShredOutput extends ActionDefinition<attestShredOutput.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'attestShredOutput';
    description: 'Certifies the shred output with material recovery rate validation (≥95%) and seat textile recovery confirmation.';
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
