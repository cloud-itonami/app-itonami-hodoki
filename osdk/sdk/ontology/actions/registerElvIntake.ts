import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerElvIntake {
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
    intakeAuditPassed: {
      displayName: 'IntakeAuditPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    modelYear: {
      displayName: 'ModelYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    vin: {
      displayName: 'Vin';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new end-of-life vehicle into the intake system, validating VIN format and initiating the intake audit workflow.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeAuditPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly modelYear: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vin: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new end-of-life vehicle into the intake system, validating VIN format and initiating the intake audit workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerElvIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerElvIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new end-of-life vehicle into the intake system, validating VIN format and initiating the intake audit workflow.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [intakeAuditPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} modelYear
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vin
 */
export interface registerElvIntake extends ActionDefinition<registerElvIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerElvIntake';
    description: 'Registers a new end-of-life vehicle into the intake system, validating VIN format and initiating the intake audit workflow.';
    displayName: 'Register ELV Intake';
    modifiedEntities: {
      ElvIntakeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerElvIntake.ParamsDefinition;
    rid: 'ri.action.register-elv-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-elv-intake';

    signatures: registerElvIntake.Signatures;
  };
  apiName: 'registerElvIntake';
  type: 'action';
  unsanitizedApiName: 'register-elv-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerElvIntake: registerElvIntake = {
  apiName: 'registerElvIntake',
  type: 'action',
  unsanitizedApiName: 'register-elv-intake',
  osdkMetadata: $osdkMetadata,
};
