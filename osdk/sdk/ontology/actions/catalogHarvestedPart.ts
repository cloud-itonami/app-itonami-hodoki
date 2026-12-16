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
    harvestedMassKg: {
      displayName: 'HarvestedMassKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    harvestTimestamp: {
      displayName: 'HarvestTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    partCondition: {
      displayName: 'PartCondition';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    partNumber: {
      displayName: 'PartNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rightToRepairEligible: {
      displayName: 'RightToRepairEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Adds a harvested part entry to the catalog with part number, condition grade, mass, and right-to-repair eligibility.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harvestedMassKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly harvestTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly partCondition: ActionParam.PrimitiveType<'string'>;

    readonly partNumber: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rightToRepairEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a harvested part entry to the catalog with part number, condition grade, mass, and right-to-repair eligibility.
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
 * Adds a harvested part entry to the catalog with part number, condition grade, mass, and right-to-repair eligibility.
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
 * @param {ActionParam.PrimitiveType<"double">} [harvestedMassKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} harvestTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} partCondition
 * @param {ActionParam.PrimitiveType<"string">} partNumber
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [rightToRepairEligible]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface catalogHarvestedPart extends ActionDefinition<catalogHarvestedPart.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'catalogHarvestedPart';
    description: 'Adds a harvested part entry to the catalog with part number, condition grade, mass, and right-to-repair eligibility.';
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
