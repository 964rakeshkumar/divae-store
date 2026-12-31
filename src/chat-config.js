/** Workers AI model and chat limits. Change the model name here only. */
export const chatModel = '@cf/ibm-granite/granite-4.0-h-micro'

export const chatLimits = {
  maxMessageLength: 400,
  maxHistoryTurns: 6,
  maxProductsToModel: 8,
  maxReplyTokens: 220,
  requestsPerMinute: 8,
}
