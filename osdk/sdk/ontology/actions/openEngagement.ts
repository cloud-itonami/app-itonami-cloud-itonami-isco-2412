import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace openEngagement {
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
    engagementEnd: {
      displayName: 'EngagementEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    engagementId: {
      displayName: 'EngagementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    engagementStart: {
      displayName: 'EngagementStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    investorName: {
      displayName: 'InvestorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    riskToleranceScore: {
      displayName: 'RiskToleranceScore';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Creates a new advisory engagement record, initiating the intake phase of the actor state graph.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly engagementId: ActionParam.PrimitiveType<'string'>;

    readonly engagementStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly investorName: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly riskToleranceScore?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new advisory engagement record, initiating the intake phase of the actor state graph.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: openEngagement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<openEngagement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new advisory engagement record, initiating the intake phase of the actor state graph.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} engagementEnd
 * @param {ActionParam.PrimitiveType<"string">} engagementId
 * @param {ActionParam.PrimitiveType<"timestamp">} engagementStart
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} investorName
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} [riskToleranceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface openEngagement extends ActionDefinition<openEngagement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'openEngagement';
    description: 'Creates a new advisory engagement record, initiating the intake phase of the actor state graph.';
    displayName: 'Open Engagement';
    modifiedEntities: {
      AdvisoryEngagement: {
        created: true;
        modified: false;
      };
    };
    parameters: openEngagement.ParamsDefinition;
    rid: 'ri.action.open-engagement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'open-engagement';

    signatures: openEngagement.Signatures;
  };
  apiName: 'openEngagement';
  type: 'action';
  unsanitizedApiName: 'open-engagement';
  osdkMetadata: typeof $osdkMetadata;
}

export const openEngagement: openEngagement = {
  apiName: 'openEngagement',
  type: 'action',
  unsanitizedApiName: 'open-engagement',
  osdkMetadata: $osdkMetadata,
};
