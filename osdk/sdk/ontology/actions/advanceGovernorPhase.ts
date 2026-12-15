import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceGovernorPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkpointId: {
      displayName: 'CheckpointId';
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
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    interruptCount: {
      displayName: 'InterruptCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    isRunning: {
      displayName: 'IsRunning';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    profileId: {
      displayName: 'ProfileId';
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
  };

  /**
   * Advances the governor to the next superstep phase, updating currentPhase and recording the run timestamp.
   */
  export interface Params {
    readonly checkpointId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly interruptCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly isRunning?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly profileId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances the governor to the next superstep phase, updating currentPhase and recording the run timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceGovernorPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceGovernorPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advances the governor to the next superstep phase, updating currentPhase and recording the run timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkpointId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentPhase
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [interruptCount]
 * @param {ActionParam.PrimitiveType<"boolean">} [isRunning]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunAt]
 * @param {ActionParam.PrimitiveType<"string">} profileId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceGovernorPhase extends ActionDefinition<advanceGovernorPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceGovernorPhase';
    description: 'Advances the governor to the next superstep phase, updating currentPhase and recording the run timestamp.';
    displayName: 'Advance Governor Phase';
    modifiedEntities: {
      ReinsuranceGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceGovernorPhase.ParamsDefinition;
    rid: 'ri.action.advance-governor-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-governor-phase';

    signatures: advanceGovernorPhase.Signatures;
  };
  apiName: 'advanceGovernorPhase';
  type: 'action';
  unsanitizedApiName: 'advance-governor-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceGovernorPhase: advanceGovernorPhase = {
  apiName: 'advanceGovernorPhase',
  type: 'action',
  unsanitizedApiName: 'advance-governor-phase',
  osdkMetadata: $osdkMetadata,
};
