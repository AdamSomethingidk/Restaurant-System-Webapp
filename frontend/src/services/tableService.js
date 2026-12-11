import api from './api'

const getAll = async () => {
  const response = await api.get('/api/tables/')
  return response.data
}

const create = async (table) => {
  const response = await api.post('/api/tables/', table)
  return response.data
}

const update = async (id, table) => {
  const response = await api.patch(`/api/tables/${id}/`, table)
  return response.data
}

const remove = async (id) => {
  await api.delete(`/api/tables/${id}/`)
}

const tableService = {
  getAll,
  create,
  update,
  remove,
}

export default tableService