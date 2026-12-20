import client from './client'

/** GET /groups */
export const getGroups = () => client.get('/groups').then((r) => r.data)

/** GET /groups/{id} (single group; available once the groups feature adds it) */
export const getGroup = (groupId) => client.get(`/groups/${groupId}`).then((r) => r.data)

/** POST /groups  body {name} */
export const createGroup = (name) => client.post('/groups', { name }).then((r) => r.data)

/** POST /groups/{id}/members  body {name} */
export const addMember = (groupId, name) =>
  client.post(`/groups/${groupId}/members`, { name }).then((r) => r.data)
