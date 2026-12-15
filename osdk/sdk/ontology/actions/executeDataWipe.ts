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
    wipeVerified: {
      displayName: 'WipeVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Initiates and records the mandatory data wipe procedure for onboard vehicle data systems.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wipeMethod: ActionParam.PrimitiveType<'string'>;

    readonly wipeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly wipeVerified: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates and records the mandatory data wipe procedure for onboard vehicle data systems.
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
 * Initiates and records the mandatory data wipe procedure for onboard vehicle data systems.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wipeMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} wipeTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} wipeVerified
 */
export interface executeDataWipe extends ActionDefinition<executeDataWipe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeDataWipe';
    description: 'Initiates and records the mandatory data wipe procedure for onboard vehicle data systems.';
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
