import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleClaimsRecovery {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimReference: {
      displayName: 'ClaimReference';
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
    lossAmount: {
      displayName: 'LossAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    recoveredAmount: {
      displayName: 'RecoveredAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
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
   * Settles a claims recovery by recording the recovered amount, setting status to settled, and marking the settlement timestamp.
   */
  export interface Params {
    readonly claimReference: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lossAmount: ActionParam.PrimitiveType<'double'>;

    readonly recoveredAmount: ActionParam.PrimitiveType<'double'>;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Settles a claims recovery by recording the recovered amount, setting status to settled, and marking the settlement timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleClaimsRecovery.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleClaimsRecovery.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Settles a claims recovery by recording the recovered amount, setting status to settled, and marking the settlement timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} claimReference
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} lossAmount
 * @param {ActionParam.PrimitiveType<"double">} recoveredAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleClaimsRecovery extends ActionDefinition<settleClaimsRecovery.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleClaimsRecovery';
    description: 'Settles a claims recovery by recording the recovered amount, setting status to settled, and marking the settlement timestamp.';
    displayName: 'Settle Claims Recovery';
    modifiedEntities: {
      ClaimsRecovery: {
        created: true;
        modified: false;
      };
    };
    parameters: settleClaimsRecovery.ParamsDefinition;
    rid: 'ri.action.settle-claims-recovery';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-claims-recovery';

    signatures: settleClaimsRecovery.Signatures;
  };
  apiName: 'settleClaimsRecovery';
  type: 'action';
  unsanitizedApiName: 'settle-claims-recovery';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleClaimsRecovery: settleClaimsRecovery = {
  apiName: 'settleClaimsRecovery',
  type: 'action',
  unsanitizedApiName: 'settle-claims-recovery',
  osdkMetadata: $osdkMetadata,
};
