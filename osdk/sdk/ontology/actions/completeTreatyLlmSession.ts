import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeTreatyLlmSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    modelIdentifier: {
      displayName: 'ModelIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    outputSummary: {
      displayName: 'OutputSummary';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresHumanReview: {
      displayName: 'RequiresHumanReview';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sessionPurpose: {
      displayName: 'SessionPurpose';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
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
   * Completes an LLM session by setting completedAt, capturing the output summary, and determining whether human review is required.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly modelIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly outputSummary?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresHumanReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sessionPurpose: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Completes an LLM session by setting completedAt, capturing the output summary, and determining whether human review is required.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeTreatyLlmSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeTreatyLlmSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Completes an LLM session by setting completedAt, capturing the output summary, and determining whether human review is required.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} modelIdentifier
 * @param {ActionParam.PrimitiveType<"string">} [outputSummary]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHumanReview]
 * @param {ActionParam.PrimitiveType<"string">} sessionPurpose
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeTreatyLlmSession extends ActionDefinition<completeTreatyLlmSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeTreatyLlmSession';
    description: 'Completes an LLM session by setting completedAt, capturing the output summary, and determining whether human review is required.';
    displayName: 'Complete Treaty LLM Session';
    modifiedEntities: {
      TreatyLlmSession: {
        created: true;
        modified: false;
      };
    };
    parameters: completeTreatyLlmSession.ParamsDefinition;
    rid: 'ri.action.complete-treaty-llm-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-treaty-llm-session';

    signatures: completeTreatyLlmSession.Signatures;
  };
  apiName: 'completeTreatyLlmSession';
  type: 'action';
  unsanitizedApiName: 'complete-treaty-llm-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeTreatyLlmSession: completeTreatyLlmSession = {
  apiName: 'completeTreatyLlmSession',
  type: 'action',
  unsanitizedApiName: 'complete-treaty-llm-session',
  osdkMetadata: $osdkMetadata,
};
