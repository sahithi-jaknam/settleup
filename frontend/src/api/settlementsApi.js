import client from './client'

/** GET /groups/{id}/settlements */
export const getSettlements = (groupId) =>
  client.get(`/groups/${groupId}/settlements`).then((r) => r.data)

/** POST /groups/{id}/settlements  body {fromId, toId, amount} */
export const createSettlement = (groupId, { fromId, toId, amount }) =>
  client.post(`/groups/${groupId}/settlements`, { fromId, toId, amount }).then((r) => r.data)
