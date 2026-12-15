import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealAuditEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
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
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryHash: {
      displayName: 'EntryHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventTimestamp: {
      displayName: 'EventTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    eventType: {
      displayName: 'EventType';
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
    isImmutable: {
      displayName: 'IsImmutable';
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
   * Applies an immutable seal to an audit ledger entry, computing its cryptographic hash and preventing further modification.
   */
  export interface Params {
    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly eventTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly eventType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isImmutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies an immutable seal to an audit ledger entry, computing its cryptographic hash and preventing further modification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealAuditEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealAuditEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Applies an immutable seal to an audit ledger entry, computing its cryptographic hash and preventing further modification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryHash]
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"timestamp">} eventTimestamp
 * @param {ActionParam.PrimitiveType<"string">} eventType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isImmutable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealAuditEntry extends ActionDefinition<sealAuditEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealAuditEntry';
    description: 'Applies an immutable seal to an audit ledger entry, computing its cryptographic hash and preventing further modification.';
    displayName: 'Seal Audit Entry';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: sealAuditEntry.ParamsDefinition;
    rid: 'ri.action.seal-audit-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-audit-entry';

    signatures: sealAuditEntry.Signatures;
  };
  apiName: 'sealAuditEntry';
  type: 'action';
  unsanitizedApiName: 'seal-audit-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealAuditEntry: sealAuditEntry = {
  apiName: 'sealAuditEntry',
  type: 'action',
  unsanitizedApiName: 'seal-audit-entry',
  osdkMetadata: $osdkMetadata,
};
