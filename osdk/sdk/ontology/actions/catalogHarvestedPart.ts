import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace catalogHarvestedPart {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    conditionGrade: {
      displayName: 'ConditionGrade';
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
    harvestTimestamp: {
      displayName: 'HarvestTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    partCategory: {
      displayName: 'PartCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provenanceBinderRef: {
      displayName: 'ProvenanceBinderRef';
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
  };

  /**
   * Adds a harvested part to the right-to-repair catalog with condition grading and provenance binder linkage.
   */
  export interface Params {
    readonly conditionGrade: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harvestTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly partCategory: ActionParam.PrimitiveType<'string'>;

    readonly provenanceBinderRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a harvested part to the right-to-repair catalog with condition grading and provenance binder linkage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: catalogHarvestedPart.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<catalogHarvestedPart.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a harvested part to the right-to-repair catalog with condition grading and provenance binder linkage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} conditionGrade
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} harvestTimestamp
 * @param {ActionParam.PrimitiveType<"string">} partCategory
 * @param {ActionParam.PrimitiveType<"string">} [provenanceBinderRef]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface catalogHarvestedPart extends ActionDefinition<catalogHarvestedPart.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'catalogHarvestedPart';
    description: 'Adds a harvested part to the right-to-repair catalog with condition grading and provenance binder linkage.';
    displayName: 'Catalog Harvested Part';
    modifiedEntities: {
      PartsHarvestCatalog: {
        created: true;
        modified: false;
      };
    };
    parameters: catalogHarvestedPart.ParamsDefinition;
    rid: 'ri.action.catalog-harvested-part';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'catalog-harvested-part';

    signatures: catalogHarvestedPart.Signatures;
  };
  apiName: 'catalogHarvestedPart';
  type: 'action';
  unsanitizedApiName: 'catalog-harvested-part';
  osdkMetadata: typeof $osdkMetadata;
}

export const catalogHarvestedPart: catalogHarvestedPart = {
  apiName: 'catalogHarvestedPart',
  type: 'action',
  unsanitizedApiName: 'catalog-harvested-part',
  osdkMetadata: $osdkMetadata,
};
