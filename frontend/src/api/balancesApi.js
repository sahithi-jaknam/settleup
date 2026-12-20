import client from './client'

/** GET /groups/{id}/balances -> [{memberId, name, paid, owes, net}] */
export const getBalances = (groupId) =>
  client.get(`/groups/${groupId}/balances`).then((r) => r.data)

/** GET /groups/{id}/simplify -> [{fromId, fromName, toId, toName, amount}] */
export const getSimplifiedDebts = (groupId) =>
  client.get(`/groups/${groupId}/simplify`).then((r) => r.data)
