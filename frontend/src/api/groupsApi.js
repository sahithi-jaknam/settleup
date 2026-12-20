import client from './client'

/** GET /groups */
export const getGroups = () => client.get('/groups').then((r) => r.data)

/** GET /groups/{id} -> {id, name, createdAt, memberCount, members:[{id, name}]} */
export const getGroup = (groupId) => client.get(`/groups/${groupId}`).then((r) => r.data)

/** POST /groups  body {name, memberNames?} -> the created group with its members */
export const createGroup = (name, memberNames = []) =>
  client.post('/groups', { name, memberNames }).then((r) => r.data)

/** POST /groups/{id}/members  body {name} */
export const addMember = (groupId, name) =>
  client.post(`/groups/${groupId}/members`, { name }).then((r) => r.data)
