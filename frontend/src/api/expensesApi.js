import client from './client'

/** GET /groups/{id}/expenses */
export const getExpenses = (groupId) =>
  client.get(`/groups/${groupId}/expenses`).then((r) => r.data)

/**
 * POST /groups/{id}/expenses
 * expense: {description, amount, paidById, splitType: 'EQUAL'|'EXACT'|'PERCENT',
 *           participants: [{memberId, value}]}
 */
export const createExpense = (groupId, expense) =>
  client.post(`/groups/${groupId}/expenses`, expense).then((r) => r.data)

export const SPLIT_TYPES = ['EQUAL', 'EXACT', 'PERCENT']
